// Online: phiên rollback (chỉ gửi phím) + phòng PeerJS (WebRTC, có nối lại).
(function (G) {
  const { Sim } = G,
    DELAY = 2, // độ trễ phím gốc (khung hình), hai máy phải giống nhau
    MAXPRED = 12; // đoán trước tối đa bấy nhiêu khung rồi mới dừng chờ; phải nhỏ hơn 16 (số trạng thái lưu trong save)
  // Ping cao thì phím của mình trễ thêm 1-2 khung để đối thủ ít bị quay lui. Chốt lúc vào trận, mỗi máy tự tính được
  const treThem = rtt => (rtt >= 250 ? 2 : rtt >= 150 ? 1 : 0);
  // Một trận online. Mỗi máy đoán trước phím của đối thủ để chơi mượt; đoán sai thì quay lui (rollback) và tính lại.
  // f = khung hình hiện tại, loc / rem = phím của mình / đối thủ, save = các trạng thái đã lưu, back = khung hình cần quay lui
  class Session {
    constructor(state, me, id, send, rtt = 0) {
      this.s = state;
      this.me = me;
      this.id = id;
      this.send = send;
      this.f = 0;
      this.loc = Array(DELAY + treThem(rtt)).fill(0); // phần trễ thêm được gửi đi như phím trống
      this.rem = Array(DELAY).fill(0);
      this.used = [];
      this.save = [];
      this.ack = DELAY - 1;
      this.rf = 0;
      this.rAdv = 0;
      this.back = -1;
      this.seen = new Set();
      this.events = [];
      this.stall = 0;
      this.rollbacks = 0;
      this.maxBack = 0;
      this.desync = false;
      this.hashes = {};
      this.rh = {};
      this.skip = 0;
      this.rtt = rtt;
    }
    recv(m) {
      if (m.m !== this.id) return;
      for (let k = 0; k < m.d.length; k++) {
        const f = m.s + k;
        if (f !== this.rem.length) continue;
        this.rem.push(m.d[k]);
        if (f < this.f && this.used[f] !== m.d[k] && (this.back < 0 || f < this.back)) this.back = f;
      }
      if (m.a > this.ack) this.ack = m.a;
      if (m.f > this.rf) {
        this.rf = m.f;
        this.rAdv = m.v;
      }
      if (m.h) this.rh[m.h[0]] = m.h[1];
    }
    sim() {
      const f = this.f,
        r = f < this.rem.length ? this.rem[f] : this.rem[this.rem.length - 1] & 15;
      this.used[f] = r;
      this.save[f % 16] = Sim.clone(this.s);
      Sim.step(this.s, this.me ? r : this.loc[f], this.me ? this.loc[f] : r);
      for (const e of this.s.ev) {
        const k = f + e[0] + e[1];
        if (!this.seen.has(k)) {
          this.seen.add(k);
          this.events.push(e);
        }
      }
      this.f++;
    }
    get waiting() {
      return this.stall;
    }
    tick(input) {
      if (this.back >= 0) {
        const to = this.f,
          n = to - this.back;
        this.rollbacks++;
        if (n > this.maxBack) this.maxBack = n;
        this.f = this.back;
        this.s = Sim.clone(this.save[this.f % 16]);
        this.back = -1;
        while (this.f < to) this.sim();
      }
      // trạng thái đã xác nhận từ cả hai phía => so mã kiểm
      const c = Math.floor(Math.min(this.f - 1, this.rem.length - 1) / 60) * 60;
      if (c > 0 && !(c in this.hashes) && this.f - c < 16) this.hashes[c] = Sim.hash(this.save[c % 16]);
      for (const k in this.rh)
        if (k in this.hashes) {
          if (this.rh[k] !== this.hashes[k]) this.desync = true;
          delete this.rh[k];
        }
      const adv = this.f - (this.rf + this.rtt / 2 / 16.67),
        lead = (adv - this.rAdv) / 2;
      let ok = true;
      if (this.f - this.rem.length >= MAXPRED) {
        ok = false;
        this.stall++;
      } else {
        this.stall = 0;
        if (lead > 0.8 && ++this.skip >= 8) {
          this.skip = 0;
          ok = false;
        }
      }
      if (ok) {
        this.loc.push(input);
        this.sim();
      }
      const st = this.ack + 1,
        hs = Object.keys(this.hashes),
        hk = hs[hs.length - 1];
      this.send({
        t: 'i',
        m: this.id,
        s: st,
        d: this.loc.slice(st, st + 120),
        a: this.rem.length - 1,
        f: this.f,
        v: +adv.toFixed(1),
        h: hk ? [+hk, this.hashes[hk]] : undefined
      });
      return ok;
    }
    confirmed(ph) {
      return this.s.ph === ph && this.s.t > 20 && this.rem.length >= this.f - 15;
    }
  }

  const PRE = 'hlw-fighter-v17-',
    AB = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  // Phòng chờ và đường truyền PeerJS: tạo phòng, vào phòng, đo độ trễ, tự nối lại
  class Room {
    constructor(code, cb) {
      this.host = !code;
      this.cb = cb;
      this.rtt = 0;
      this.last = 0;
      this.conn = null;
      this.ever = false;
      this.dead = false;
      this.mo = false; // đã từng nối được máy chủ ghép phòng
      this.t0 = performance.now();
      const rnd = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), v => AB[v % AB.length]).join('');
      this.code = code || rnd(6);
      this.key = rnd(10);
      this.open();
      this.iv = setInterval(() => this.beat(), 500);
      // điện thoại chuyển sang app khác (gửi link mời) thường bị ngắt mạng: quay lại thì nối lại ngay
      this.hien = () => document.hidden || this.noiLai();
      document.addEventListener('visibilitychange', this.hien);
    }
    noiLai() {
      const p = this.peer;
      if (!this.dead && !p.destroyed && p.disconnected) p.reconnect();
    }
    // Người thứ ba vào: báo đủ người rồi đóng
    tuChoi(c) {
      for (const t of [0, 100, 200]) setTimeout(() => c.open && c.send('{"t":"full"}'), t); // gói mất không được gửi lại
      setTimeout(() => c.close(), 500);
    }
    open() {
      const opt = { debug: 0 },
        p = (this.peer = this.host ? new G.Peer(PRE + this.code, opt) : new G.Peer(opt));
      p.on('open', () => {
        this.mo = true;
        if (this.host) this.cb.ready && this.cb.ready(this.code);
        else if (!this.ever || this.lost) this.join();
      });
      p.on('connection', c => {
        const k = c.metadata && c.metadata.key;
        if (this.guest && this.guest !== k) {
          c.on('open', () => this.tuChoi(c));
          return;
        }
        this.use(c, k); // chỉ giữ chỗ khi đường truyền mở được, kẻo khách vào hụt rồi thử lại bị báo đủ người
      });
      p.on('disconnected', () => {
        if (!this.dead) setTimeout(() => this.noiLai(), 1000);
      });
      p.on('error', e => {
        if (this.dead) return;
        if (e.type === 'peer-unavailable') {
          // chủ phòng có thể đang nối lại: thử thêm tới 20 giây rồi mới báo
          if (this.ever) return;
          if (performance.now() - this.t0 > 20000) this.fail('Không tìm thấy phòng. Chủ phòng cần mở sẵn trang và giữ phòng.');
          else setTimeout(() => this.ever || this.join(), 1500);
        } else if (e.type === 'browser-incompatible')
          this.fail('Trình duyệt này không hỗ trợ chơi online. Hãy mở link bằng Chrome hoặc Safari.');
        else if (!this.mo && ['network', 'server-error', 'socket-error', 'unavailable-id'].includes(e.type))
          this.fail('Không kết nối được máy chủ ghép phòng. Kiểm tra mạng rồi thử lại.');
      });
    }
    join() {
      if (this.dead || this.peer.disconnected) return;
      this.tryAt = performance.now();
      this.use(
        this.peer.connect(PRE + this.code, {
          // peerjs.min.js đã sửa: reliable false thì thêm maxRetransmits 0 (không gửi lại gói mất). Đổi bản PeerJS phải sửa lại
          serialization: 'raw', reliable: false,
          metadata: { key: this.key }
        })
      );
    }
    // k = khoá của khách (chỉ có ở máy chủ phòng)
    use(c, k) {
      const old = this.pend;
      this.pend = c;
      if (!this.host && old && old !== c && old !== this.conn) old.close();
      c.on('open', () => {
        if (this.dead) return;
        if (this.host) {
          if (this.guest && this.guest !== k) return this.tuChoi(c);
          this.guest = k;
        }
        const o = this.conn;
        this.conn = c;
        if (o && o !== c) o.close();
        this.last = performance.now();
        if (!this.ever) {
          this.ever = true;
          this.cb.joined && this.cb.joined();
        }
      });
      c.on('data', d => {
        if (this.dead || (this.host && this.guest !== k)) return;
        let m;
        try {
          m = JSON.parse(d);
        } catch (e) {
          return;
        }
        this.last = performance.now();
        if (m.t === 'ping') this.send({ t: 'pong', n: m.n });
        else if (m.t === 'pong') {
          const r = performance.now() - m.n;
          this.rtt = this.rtt ? this.rtt * 0.7 + r * 0.3 : r;
        } else if (m.t === 'full') this.fail('Phòng đã đủ 2 người.');
        else if (m.t === 'bye') this.fail('Đối thủ đã rời phòng.');
        else this.cb.msg(m);
      });
    }
    beat() {
      if (this.dead) return;
      const now = performance.now();
      this.send({ t: 'ping', n: now });
      if (!this.ever) {
        if (!this.host && this.tryAt && now - this.tryAt > 20000)
          this.fail('Không nối trực tiếp được tới chủ phòng. Thử đổi mạng (wifi ↔ 4G) ở một trong hai máy.');
        return;
      }
      const gone = now - this.last;
      if (gone > 30000) this.fail('Mất kết nối với đối thủ.');
      else if (gone > 3000 && !this.host && now - this.tryAt > 5000) this.join();
    }
    get lost() {
      return this.ever && performance.now() - this.last > 2000;
    }
    send(m) {
      const c = this.conn;
      if (c && c.open)
        try {
          c.send(JSON.stringify(m));
        } catch (e) {
          /* kênh vừa đóng, beat() sẽ nối lại */
        }
    }
    fail(t) {
      if (this.dead) return;
      this.close(true);
      this.cb.fail(t);
    }
    close(silent) {
      if (this.dead) return;
      if (!silent) {
        this.send({ t: 'bye' }); // gửi ngay: lúc đóng hoặc tải lại trang thì setTimeout không kịp chạy
        for (const t of [100, 200]) setTimeout(() => this.send({ t: 'bye' }), t); // gửi lặp phòng khi mất gói
      }
      this.dead = true;
      document.removeEventListener('visibilitychange', this.hien);
      clearInterval(this.iv);
      const p = this.peer;
      setTimeout(() => p.destroy(), 300);
    }
  }
  G.Net = { Session, Room };
})(typeof window === 'undefined' ? globalThis : window);
