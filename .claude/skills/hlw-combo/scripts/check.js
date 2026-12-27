// Kiểm tra luật đánh, không cần trình duyệt. Chạy: node .claude/skills/hlw-combo/scripts/check.js [combo|timing|do|chieu|net|balance]
// Không ghi tên phần nào thì chạy tất cả song song. Mã thoát 1 = có lỗi.
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(__dirname, '../../../..'), [part, arg] = process.argv.slice(2);
if (!part) {
  load(); const N = Sim.CH.length, todo = [...Sim.CH.map((_, i) => 'balance ' + i), 'net', 'combo', 'timing', 'do', 'chieu'], rs = []; // mỗi võ sĩ một tiến trình, chừa lại 1 nhân CPU
  const run = j => new Promise(done => {
    const c = spawn(process.execPath, [__filename, ...j.split(' ')]); let out = '';
    c.stdout.on('data', d => out += d); c.stderr.on('data', d => out += d); c.on('close', code => done({ j, code, out }));
  });
  const worker = async () => { while (todo.length) rs.push(await run(todo.shift())); };
  Promise.all(Array.from({ length: Math.max(1, os.cpus().length - 1) }, worker)).then(() => {
    const w = Array(N).fill(0), g = Array(N).fill(0); let bad = 0;
    for (const { j, code, out } of rs) {
      if (code) bad = 1;
      if (j.startsWith('balance') && !code) { const [a, b] = JSON.parse(out); a.forEach((x, i) => { w[i] += x; g[i] += b[i]; }); }
      else console.log(`== ${j}${code ? ' LỖI' : ''}\n${out}`);
    }
    console.log('== balance (máy khó đấu nhau, nên giữ 40-60%, sai số khoảng ±4%)');
    console.log(Sim.CH.map((c, i) => `${c.id} ${Math.round(100 * w[i] / g[i])}%`).join('  ')); process.exit(bad);
  });
} else {
  load('giao-dien/dien-thu'); const { IN, CH } = Sim, HIT = ['light', 'heavy', 'throw'];
  const KEY = { P: IN.P, K: IN.K, S: IN.S, D: IN.D | IN.S, X: IN.X }, LAST = { S: 'special', D: 'unique', X: 'super' };
  if (part === 'combo') { // mọi combo x mọi đối thủ x giữa sân / sát tường
    CH.forEach((c, i) => c.cb.forEach((cb, n) => { const res = new Set(); for (let o = 0; o < CH.length; o++) for (const wall of [0, 1]) {
      const a = Info.preview(i, 'c' + n), s = a.s; s.p[1].c = o; s.p[1].hp = CH[o].hp; if (wall) { s.p[0].x = 1550; s.p[1].x = 1655; }
      let k, hits = 0, dmg = 0, drop = false, moves = []; while (k = a.keys()) { Sim.step(s, k[0], 0); const p = s.p[0]; if (p.st === 'atk' && moves[moves.length - 1] !== p.mv) moves.push(p.mv); for (const e of s.ev) if (HIT.includes(e[0]) && e[1] === 1) { if (e[5] === 1 && hits) drop = true; hits = Math.max(hits, e[5]); dmg += e[4]; } }
      const ok = !drop && moves.length === cb.keys.length && hits >= cb.keys.length; if (!ok) process.exitCode = 1; res.add(`${hits} hit/${dmg}${wall ? ' (tường)' : ''}${ok ? '' : ' RƠI ' + moves.join('>')}`);
    } console.log(c.id.padEnd(9), cb.keys.padEnd(9), [...res].join(', ')); }));
  } else if (part === 'timing') { // bấm đều tay, mỗi nút cách nhau iv khung hình
    for (const iv of [6, 8, 10, 12, 14, 16, 18, 20]) { let n = 0; const bad = []; CH.forEach((c, i) => c.cb.forEach(cb => {
      n++; const s = arena(i, (i + 1) % CH.length), mv = []; for (let f = 0; f < 320; f++) { const q = Math.floor(f / iv); Sim.step(s, q < cb.keys.length && f % iv < 3 ? KEY[cb.keys[q]] : 0, 0); const p = s.p[0]; if (p.st === 'atk' && mv[mv.length - 1] !== p.mv) mv.push(p.mv); }
      const last = LAST[cb.keys.slice(-1)]; if (mv.length !== cb.keys.length || last && mv[mv.length - 1] !== last) bad.push(`${c.id} ${cb.keys}`);
    })); if (bad.length) process.exitCode = 1; console.log(`${iv} khung hình/nút: ${n - bad.length}/${n}`, bad.join(', ')); }
  } else if (part === 'do') { // luật đỡ: đỡ thường, đỡ chuẩn rồi trả đòn, bấm lùi liên tục, gỡ quật
    const ev = (a, f1, f2, n = 90) => { const s = arena(a, (a + 1) % CH.length), out = []; for (let f = 0; f < n; f++) { Sim.step(s, f1(f, s), f2(f, s)); for (const e of s.ev) out.push(e[0] + e[1]); } return out; };
    const bao = (ten, ok) => { if (!ok) process.exitCode = 1; console.log(ok ? 'đạt' : 'LỖI', ten); }, P = f => f === 5 ? IN.P : 0, moi = g => CH.every((_, i) => g(i));
    bao('giữ lùi từ sớm là đỡ thường', moi(i => { const o = ev(i, f => f === 20 ? IN.P : 0, () => IN.R | IN.D); return o.includes('block1') && !o.includes('parry1'); }));
    bao('bấm lùi sát lúc chạm là đỡ chuẩn, đấm trả chắc chắn trúng', moi(i => { let t = 0; const o = ev(i, (f, s) => P(f) || (f > 30 && IN.L), (f, s) => { const d = s.p[1]; if (d.st === 'block') t = 1; return t && d.st === 'idle' ? IN.P : f >= 6 && !t ? IN.R : 0; }); return o.includes('parry1') && o.includes('light0'); }));
    bao('đỡ thường cú đá rồi đấm trả là trúng', moi(i => { let t = 0; const o = ev(i, (f, s) => f === 20 ? IN.K : f > 50 && s.p[0].st !== 'atk' ? IN.L : 0, (f, s) => { const d = s.p[1]; if (d.st === 'block') t = 1; return t && d.st !== 'block' ? (t++ < 4 ? IN.P : 0) : IN.R | IN.D; }); return o.includes('block1') && !o.includes('parry1') && o.includes('light0'); }));
    bao('bấm lùi liên tục không được đỡ chuẩn', moi(i => !ev(i, f => f === 40 ? IN.P : 0, f => f % 4 < 2 ? IN.R : 0).includes('parry1')));
    const quat = (i, go) => ev(i, f => f === 5 ? IN.P | IN.K : 0, (f, s) => s.p[1].tv && s.stop === go ? IN.P | IN.K : 0);
    bao('quật trúng khi không gỡ, gỡ được khi bấm kịp', moi(i => { const a = quat(i, -1), b = quat(i, 3); return a.includes('grab1') && a.includes('throw1') && b.includes('tech1') && !b.includes('throw1'); }));
    // nhảy: không giật ngang, quay đúng hướng khi qua đầu, nhớ phím nhảy bấm sớm
    bao('nhảy vào người không bị giật ngang', moi(i => { for (let d = 60; d <= 400; d += 20) { const s = arena(i, (i + 1) % CH.length); s.p[0].x = 1000 - d; s.p[1].x = 1000; for (let f = 0; f < 60; f++) { const x = s.p.map(p => p.x); Sim.step(s, f < 3 ? IN.U | IN.R : 0, 0); if (s.p.some((p, k) => Math.abs(p.x - x[k]) > 24)) return false; } } return true; }));
    bao('nhảy qua đầu rồi đá là đá về phía đối thủ', moi(i => { const s = arena(i, (i + 1) % CH.length), p = s.p[0], o = s.p[1]; Object.assign(p, { st: 'jump', x: o.x + 50, y: 150, vy: 3, vx: 3, dir: 1 }); let t = 0; for (let f = 0; f < 40; f++) { Sim.step(s, f === 2 ? IN.K : 0, 0); if (s.ev.some(e => e[0] === 'heavy' && e[1] === 1)) t = 1; } return t; }));
    bao('chạm nhanh phím nhảy trước khi đấm xong (đấm trúng, kể cả 6 khung đứng hình) vẫn nhảy', moi(i => { const m = CH[i].mv.punch, T = m.s + m.a + m.r + 6; for (let q = T - 6; q < T + 3; q++) if (!ev(i, f => f < 2 ? IN.P : f >= q && f < q + 2 ? IN.U : 0, () => 0).includes('jump0')) return false; return true; }));
  } else if (part === 'chieu') { // ba chiêu ti, kh, s2: diễn thử phải trúng, đúng đòn và kết thúc gọn
    CH.forEach((c, i) => { const ra = []; for (const k of ['ti', 'kh', 's2']) { const a = Info.preview(i, k), s = a.s; let q, n = 0, dmg = 0, dung = 0, f = 0; while (q = a.keys()) { f++; Sim.step(s, q[0], q[1]); if (s.p[0].st === 'atk' && s.p[0].mv === k) dung = 1; for (const e of s.ev) if (HIT.includes(e[0]) && e[1] === 1) { n++; dmg += e[4]; } }
      const ok = n && dung && f < 330; if (!ok) process.exitCode = 1; ra.push(`${k} ${n} hit/${dmg}${ok ? '' : ' LỖI' + (dung ? '' : ' không ra đòn') + (n ? '' : ' hụt')}`); } console.log(c.id.padEnd(9), ra.join(', ')); });
    const bao = (ten, ok) => { if (!ok) process.exitCode = 1; console.log(ok ? 'đạt' : 'LỖI', ten); }, chay = (i, f1, n = 90) => { const s = arena(i, (i + 1) % CH.length), mv = new Set(); for (let f = 0; f < n; f++) { Sim.step(s, f1(f, s), 0); if (s.p[0].st === 'atk') mv.add(s.p[0].mv); } return mv; };
    bao('đứng yên bấm Chiêu, Siêu vẫn ra chiêu cũ', CH.every((_, i) => chay(i, f => f === 5 ? IN.S : 0).has('special') && chay(i, f => f === 5 ? IN.X : 0).has('super')));
    bao('đang nối đòn mà giữ tiến thì Chiêu vẫn là chiêu thường', CH.every((_, i) => { const m = chay(i, (f, s) => IN.R | (f === 5 ? IN.P : f > 5 && s.p[0].hit ? IN.S : 0), 40); return m.has('special') && !m.has('ti'); }));
    bao('bấm Chiêu ngay lúc vừa nhảy vẫn ra chiêu trên không', CH.every((_, i) => { const m = chay(i, f => f === 5 ? IN.U : f === 8 ? IN.S : 0); return m.has('kh') && !m.has('special'); }));
  } else if (part === 'net') { // hai phiên rollback, độ trễ 3-7 khung hình; võ sĩ lẻ thử mạng xấu: 9-13 khung, mất 5% gói, một máy trễ phím thêm
    for (let r = 0; r < CH.length; r++) { const q = [[], []], xau = r % 2; let t = 0; const S = [0, 1].map(m => new Net.Session(Sim.create(r, (r + 3) % CH.length), m, 1, x => xau && Math.random() < 0.05 || q[1 - m].push([t + (xau ? 9 : 3) + Math.floor(Math.random() * 5), JSON.stringify(x)]), xau && m ? 300 : 0)), ai = [makeAI(0, 2), makeAI(1, 2)];
      for (; t < 5000; t++) for (let m = 0; m < 2; m++) { q[m] = q[m].filter(e => e[0] > t || (S[m].recv(JSON.parse(e[1])), false)); S[m].tick(ai[m](S[m].s)); }
      const off = S[0].desync || S[1].desync || !(Math.max(...Object.keys(S[0].hashes)) > 3000); if (off) process.exitCode = 1; console.log(CH[r].id.padEnd(9), off ? 'LỆCH' : 'khớp', S[0].rollbacks, 'rollback'); }
  } else if (part === 'balance') {
    const N = CH.length, w = Array(N).fill(0), g = Array(N).fill(0); const a = +arg; for (let b = 0; b < N; b++) if (a !== b) for (let r = 0; r < 40; r++) {
      const s = Sim.create(a, b), A = makeAI(0, 2), B = makeAI(1, 2); let n = 0; while (s.ph !== 'over' && n++ < 30000) Sim.step(s, A(s), B(s)); if (s.ph !== 'over') throw Error('trận không kết thúc'); g[a]++; g[b]++; if (s.win === 0) w[a]++; if (s.win === 1) w[b]++; }
    console.log(JSON.stringify([w, g]));
  } else { console.error('Không có phần: ' + part); process.exitCode = 1; }
}
function load(...them) { // file võ sĩ và luật nạp đúng thứ tự trong index.html
  const ds = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/js\/((?:vo-si|luat)\/[\w-]+)\.js/g)].map(m => m[1]);
  for (const f of [...ds, ...them]) (0, eval)(fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8'));
}
function arena(a, b) { const s = Sim.create(a, b, { training: 1 }); while (s.ph !== 'fight') Sim.step(s, 0, 0); s.p[0].x = 797; s.p[1].x = 902; return s; }
