// Vẽ 3D: đạn đang bay. Khối dựng ở các file dan-*.js
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, PI, wx, grp, scene, burst, loaiDan, nhay, khoiTrangPhuc, khoiDoVat, khoiPhep
  } = G.Ve3;

  // dùng lại theo loại vì rollback tạo lại đối tượng
  const shots = {},
    fx = grp(scene);
  // dựng khối 3D cho một loại đạn
  function mkShot(k) {
    const g = grp(scene),
      d = G.Ve3.DAN[k];
    if (d) d.tao(g);
    else if (!khoiTrangPhuc(k, g) && !khoiDoVat(k, g)) khoiPhep(k, g);
    return g;
  }
  function drawShots(s) {
    const n = {};
    for (const q of s.pr) {
      const k = loaiDan(s, q),
        L = shots[k] || (shots[k] = []),
        i = (n[k] = (n[k] || 0) + 1),
        g = L[i - 1] || (L[i - 1] = mkShot(k));
      g.visible = true;
      g.position.set(wx(q.x), q.y / 100, 0.05);
      const rieng = G.Ve3.DAN[k];
      if (rieng) {
        if (rieng.ve) rieng.ve(g, q, s);
      } else if (g.b) {
        g.rotation.y = q.d * 0.35;
        g.rotation.z = Math.sin(q.age * 0.3) * 0.08;
      } else if (k === 'boom') g.scale.setScalar(Math.min(1, q.age / 6) * (1 + Math.sin(q.age * 1.5) * 0.08));
      else if (k === 'carrot') g.rotation.y = q.age * 0.3;
      else if (k === 'namdam' || k === 'nuoc') {
        // hướng theo đường bay, to theo cỡ viên đạn
        const goc = Math.atan2(q.vy, Math.abs(q.vx)), // mặt trước luôn là +X rồi mới lật theo hướng bay
          len = Math.max(0.85, q.w / 72);
        g.rotation.set(0, q.d > 0 ? 0 : PI, goc);
        g.scale.setScalar(len);
        if (!s.stop) {
          const cs = k === 'namdam' ? [0xffffff, 0xffe04a] : [0x8fdcff, 0xffffff];
          burst(g.position.x - q.d * 0.3, g.position.y, 2, cs, 3);
        }
      } else if (k === 'boro') {
        const to = Math.max(0.9, q.w / 64);
        g.scale.setScalar(to * (1 + Math.sin(tt.now * 0.9) * 0.06));
        g.duoi.rotation.z = Math.atan2(q.vy, q.vx);
        if (!s.stop) burst(g.position.x, g.position.y, 4, [0xffd84a, 0xff7b2e, 0xff4a2e], 4);
      } else if (k === 'maydien') {
        nhay(g, q.age);
        g.scale.setScalar(1.15);
        if (!s.stop) burst(g.position.x, g.position.y, 2, [0xffe04a, 0xffffff], 4);
      } else if (k === 'bantay') {
        g.rotation.set(0, q.d * 0.4, -q.d * (0.5 + Math.sin(q.age * 0.3) * 0.35));
        g.scale.setScalar(q.k === 'trap' ? 1.5 * Math.min(1, q.age / 8, q.life / 8) : 1.25);
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xff8fb4, 0xd48bff, 0xffffff], 3);
      } else if (k === 'coca') {
      } else if (k === 'honam') {
        g.rotation.set(0, q.d * 0.55, Math.sin(q.age * 0.25) * 0.25);
        g.scale.setScalar(Math.max(1, q.h / 88));
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xffffff, 0xff9ac8], 2.5);
      } else if (k === 'bot') {
        g.scale.setScalar(1.25 + Math.sin(q.age * 0.3) * 0.08);
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 2, [0xffffff, 0xffd9ee, 0xbfe9ff], 3);
      } else if (k === 'locbot') {
        for (let i = 0; i < 26; i++) {
          const u = (i / 26 + q.age * 0.006) % 1, // bong bóng vừa xoáy vừa bay dần lên
            a = i * 2.4 + q.age * 0.28,
            r = 0.2 + u * 0.55;
          g.children[i].position.set(Math.cos(a) * r + Math.sin(q.age * 0.15 + u * 4) * 0.1, -1.15 + u * 2.5, Math.sin(a) * r * 0.8);
          g.children[i].scale.setScalar(Math.min(1, u * 8, (1 - u) * 8) + 0.01);
        }
        if (!s.stop) burst(g.position.x, g.position.y + 0.9, 1, [0xffffff, 0xffd9ee, 0xbfe9ff], 4);
      } else if (k === 'chanto') g.rotation.y = q.d > 0 ? -0.25 : PI + 0.25;
      else if (k === 'coca') {
        g.rotation.z = -q.d * q.age * 0.3;
        if (!s.stop) burst(g.position.x, g.position.y, 1, [0xffffff, 0xc98a5a], 2);
      } else if (k === 'ghost') {
        g.rotation.set(0, q.d * 0.6, Math.sin(q.age * 0.25) * 0.2);
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0x8d7bff, 0xe4d6ff], 2.5);
      } else if (k === 'vitcon') g.rotation.set(0, q.d > 0 ? -0.3 : PI + 0.3, Math.sin(q.age * 0.5) * 0.25);
      else if (k === 'paw') g.scale.setScalar(Math.min(1.15, 0.5 + q.age / 10));
      else if (k === 'bow') {
        g.rotation.set(0, q.d * 0.3, Math.sin(q.age * 0.3) * 0.5);
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xff8fb4, 0xffd05c, 0xffffff], 3);
      } else if (k === 'trang') {
        g.rotation.z = -q.d * q.age * 0.22;
        if (!s.stop) burst(g.position.x, g.position.y, 2, [0xffe27a, 0xffffff], 2.5);
      } else if (k === 'zzz') {
        g.scale.setScalar(Math.min(1, 0.3 + q.age / 9));
        g.z.forEach((z, j) => (z.rotation.z = Math.sin(q.age * 0.22 + j) * 0.18));
      }
      else if (k === 'vee' || k === 'bigvee') g.rotation.y = q.d * 0.3;
      else if (k === 'saobang') {
        g.rotation.z = -q.d * q.age * 0.12;
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 2, [0xffffff, 0x8fdcff], 2.5);
      } else if (k === 'vuongmien') {
        g.rotation.set(0.12, q.age * 0.12, 0);
        g.scale.setScalar(Math.min(1, 0.3 + q.age / 8));
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 3, [0xffffff, 0x8fdcff, 0x4fa8f0], 5);
      } else if (k === 'gift') {
        g.rotation.set(0, q.age * 0.08, -q.d * q.age * 0.1);
      } else if (k === 'trap') {
        const w = q.age % 40 < 12 ? Math.sin(q.age * 1.6) * 0.1 : 0;
        g.position.y = 0.26;
        g.rotation.set(0, 0.5, w);
        g.scale.setScalar(Math.min(1, q.age / 8, q.life / 8));
      } else if (k === 'bigbox') {
        g.rotation.y = 0.35;
        g.scale.setScalar(Math.min(1, q.life / 8));
      } else if (k === 'tra') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 2, [0xe0a050, 0xdff6ff], 3);
      } else if (k === 'da') {
        g.position.y = 0.26;
        g.scale.set(Math.min(1, q.age / 8, q.life / 10), 1, Math.min(1, q.age / 8, q.life / 10));
        if (!s.stop && q.age % 9 === 0) burst(g.position.x + Math.sin(q.age) * 0.5, 0.15, 1, [0xffffff, 0xaee2ff], 2);
      } else if (k === 'dep') {
        g.rotation.set(0, 0.35, -q.d * q.age * 0.35);
      } else if (k === 'cautuyet' || k === 'tranchau') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        g.position.y = Math.max(0.22, g.position.y); // vãi ra sàn (bãi đá) vẫn nằm trên mặt đất
        g.scale.setScalar(Math.min(1, q.life / 8));
        if (!s.stop && q.vx) burst(g.position.x - q.d * 0.4, g.position.y, 1, k === 'cautuyet' ? [0xffffff, 0xcfeeff] : [0xd8a070, 0xe0a0ff], 2.5);
      } else if (k === 'keogay' || k === 'chuongvang' || k === 'banhgung') {
        g.rotation.set(0, q.d * 0.3, k === 'chuongvang' ? Math.sin(q.age * 0.5) * 0.45 : -q.d * q.age * 0.22);
        g.scale.setScalar(Math.max(1, q.h / 80));
      } else if (k === 'bongtuyet') {
        g.rotation.z = -q.d * q.age * 0.12;
        g.scale.setScalar(Math.max(1, q.h / 80));
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xffffff, 0xcfeeff], 2.5);
      } else if (k === 'caythong') {
        g.rotation.y = q.age * 0.08;
        g.scale.setScalar(Math.max(0.7, q.h / 215) * Math.min(1, q.life / 8));
      } else if (k === 'lytra') {
        const to = q.h > 150; // ly khổng lồ thì úp ngược
        g.ly.rotation.z = to ? PI : -q.d * q.age * 0.18;
        g.scale.setScalar(Math.max(1, q.h / 90) * Math.min(1, q.life / 8));
      } else if (['tatnoel', 'quachau', 'keomut', 'hopbatngo', 'muffin', 'ungtuyet', 'vonghoa', 'saobac', 'thiep'].includes(k)) {
        g.rotation.set(0, q.d * 0.3, ['hopbatngo', 'muffin'].includes(k) ? Math.sin(q.age * 0.3) * 0.2 : -q.d * q.age * 0.2);
        g.position.y = Math.max(0.3, g.position.y);
        g.scale.setScalar(Math.max(1, q.h / 80) * Math.min(1, q.life / 8));
      } else if (k === 'nguoituyet' || k === 'cauthuy' || k === 'cacao') {
        g.rotation.set(0, q.d > 0 ? -0.4 : PI + 0.4, Math.sin(q.age * 0.25) * 0.2);
        g.scale.setScalar(Math.max(1, q.h / 90) * Math.min(1, q.life / 8));
      } else if (k === 'denbong') {
        g.rotation.y = q.d > 0 ? 0 : PI;
      } else if (k === 'khucgo') {
        g.rotation.set(q.age * 0.2, 0.3, 0);
      } else if (k === 'hopchay') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 3, [0xffe04a, 0xff7a1e, 0xff3b2e], 4);
      } else if (k === 'goi') {
        g.scale.setScalar(Math.min(1, 0.4 + q.age / 6) * (1 + Math.sin(q.age) * 0.05));
      } else if (k === 'sono') {
        g.rotation.y = 0.2;
        g.scale.setScalar(Math.min(1, q.life / 8));
      } else if (k === 'ghe') {
        g.rotation.set(0.3, q.age * 0.12, -q.d * q.age * 0.25);
      } else if (k === 'goihang') {
        g.hop.rotation.set(0.3, q.age * 0.25, -q.d * q.age * 0.15);
      } else if (k === 'bom') {
        const cho = q.wait > 0 && q.n === 5; // chưa nổ
        g.no.visible = !cho && q.age > 6;
        g.hop.scale.setScalar(cho ? 1 + Math.sin(q.age * 1.4) * 0.07 : 1);
        g.lua.scale.setScalar(0.1 + (q.age % 4) * 0.02);
        g.no.scale.setScalar(1 + (q.age % 6) * 0.09);
        if (!cho && !s.stop) burst(g.position.x, g.position.y, 4, [0xffd84a, 0xff7b2e, 0xc99a5c], 9);
      } else if (k === 'saovang') {
        g.rotation.set(0, Math.sin(q.age * 0.2) * 0.6, -q.d * q.age * 0.18);
        if (!s.stop) burst(g.position.x, g.position.y + 0.5, 2, [0xffd23c, 0xffffff], 3);
      } else if (k === 'pillow' || k === 'pil') {
        g.rotation.z = -q.d * q.age * 0.28;
        g.rotation.y = 0.25;
        if (!s.stop && q.age % 3 === 0) burst(g.position.x, g.position.y, 1, [0xffffff, 0xdfe6ff], 2);
      } else if (k === 'quake') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        g.children.forEach((m, j) => {
          if (j < 6) m.scale.y = 0.35 + Math.abs(Math.sin(q.age * 0.35 + j * 1.3)) * 0.9;
        });
        if (!s.stop) burst(g.position.x, 0.1, 2, [0xd8c3b4, 0xff9a3c], 6);
      } else if (k === 'flask') {
        g.rotation.z = -q.d * q.age * 0.3;
        if (!s.stop) burst(g.position.x, g.position.y, 1, [0x7dff5a, 0xd8ff9a], 2);
      } else if (k === 'pool') {
        const r = Math.min(1, q.age / 8) * Math.min(1, q.life / 15);
        g.disc.scale.set(r, r * 0.75, 1);
        g.disc2.scale.set(r * (1 + Math.sin(tt.now * 0.15) * 0.04), r * 0.72, 1);
        g.bub.forEach((b, j) => {
          const u = (q.age * 0.022 + j * 0.37) % 1;
          b.position.set(Math.cos(j * 2.4) * 0.8 * r, -0.2 + u * 0.8, 0.1 + Math.sin(j * 2.4) * 0.5 * r);
          b.scale.setScalar(r * (1 - u));
        });
      } else if (k === 'setdien') {
        nhay(g, q.age);
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 3, [0xffe04a, 0xff3b4e, 0xffffff], 4);
      } else if (k === 'banhrang') {
        g.rotation.z = -q.d * q.age * 0.2;
        if (!s.stop) burst(g.position.x, g.position.y, 1, [0xffe04a, 0xffffff], 3);
      } else if (k === 'machdien') {
        const r = Math.min(1, q.age / 8) * Math.min(1, q.life / 15);
        g.dia.scale.set(r, 1, r * 0.75);
        g.scale.y = Math.max(0.05, r);
        nhay(g, q.age);
        if (!s.stop && q.age % 4 === 0)
          burst(g.position.x + Math.sin(q.age) * 0.8 * r, 0.1, 2, [0xffe04a, 0xffffff], 4);
      } else if (k === 'nodien') {
        g.rang.rotation.z = q.age * 0.15;
        g.scale.setScalar(Math.min(1, 0.2 + q.age / 6));
        nhay(g, q.age);
        if (!s.stop) burst(g.position.x, g.position.y, 4, [0xffe04a, 0xff3b4e, 0xffffff], 8);
      } else if (k === 'rong') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        g.scale.setScalar(Math.min(1.15, 0.4 + q.age / 10));
        g.than.forEach((t, j) =>
          t.position.set(
            -0.3 - j * 0.23,
            Math.sin(j * 0.6 - q.age * 0.35) * Math.min(0.28, 0.05 * j),
            Math.cos(j * 0.5 - q.age * 0.3) * 0.03 * j
          )
        );
        if (!s.stop) burst(g.position.x - q.d * 0.8, g.position.y, 6, [0xffd84a, 0xff7b2e, 0xff4a2e], 6);
      } else if (k === 'lua' || k === 'saochoi' || k === 'ngocrong') {
        const to = k === 'saochoi';
        g.bong.rotation.z = -q.d * q.age * 0.4;
        g.duoi.rotation.z = Math.atan2(q.vy, q.vx);
        g.duoi.scale.set(1 + Math.sin(tt.now * 0.9) * 0.12, 1 + Math.cos(tt.now * 0.7) * 0.1, 1);
        if (!s.stop)
          burst(g.position.x, g.position.y, to ? 6 : 3, [0xffd84a, 0xff7b2e, 0xff4a2e], to ? 5 : 3);
      } else if (k === 'ball') {
        g.rotation.z = -q.d * q.age * 0.4;
        g.halo.scale.setScalar(1 + Math.sin(tt.now * 0.8) * 0.15);
        if (!s.stop) burst(g.position.x, g.position.y, 3, [0xffd84a, 0xff7b2e, 0xff4a2e], 2.5);
      } else if (k === 'tornado')
        g.children.forEach((m, j) => {
          m.rotation.z = tt.now * 0.4 + j;
          m.position.x = Math.sin(tt.now * 0.25 + j * 0.7) * 0.12;
        });
    }
    for (const k in shots)
      shots[k].forEach((g, i) => {
        if (i >= (n[k] || 0)) g.visible = false;
      });
  }

  Object.assign(G.Ve3, {
    mkShot, drawShots
  });
})(window);
