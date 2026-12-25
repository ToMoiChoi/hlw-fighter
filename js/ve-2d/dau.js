// Vẽ 2D: ghép thành cái đầu, theo thứ tự từ sau ra trước
(function (G) {
  const { TAM, path, ell, tocSau, tocTruoc, mat, matNa, mu, tai, phuKien, muTrum } = G.Ve2;
  const [X, Y] = TAM;

  // gốc toạ độ = cổ
  function head(c, L, mood) {
    tai(c, L);
    tocSau(c, L);
    path(c, () => c.roundRect(-9, -12, 20, 18, 5), L.skin, 4);
    path(
      c,
      () => {
        c.moveTo(X - 35, Y - 8);
        c.quadraticCurveTo(X - 34, Y - 40, X, Y - 40);
        c.quadraticCurveTo(X + 36, Y - 40, X + 35, Y - 4);
        c.quadraticCurveTo(X + 33, Y + 26, X + 8, Y + 36);
        c.quadraticCurveTo(X - 28, Y + 30, X - 35, Y - 8);
      },
      L.skin
    );
    path(c, () => ell(c, X - 33, Y + 3, 7, 10), L.skin, 4);
    mat(c, L, mood);
    tocTruoc(c, L);
    phuKien(c, L);
    if (L.deoMatNa) matNa(c, L, mood);
    muTrum(c, L);
    mu(c, L);
  }

  Object.assign(G.Ve2, { head });
})(window);
