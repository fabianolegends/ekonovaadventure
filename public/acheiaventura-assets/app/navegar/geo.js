/* Cálculos de trilha, sem dependências de tela (testável em Node). */
(function (g) {
  const R = 6371000, K = Math.PI / 180;
  function dist(a, b) {
    const s = Math.sin((b.lat - a.lat) * K / 2) ** 2 +
      Math.cos(a.lat * K) * Math.cos(b.lat * K) * Math.sin((b.lon - a.lon) * K / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }
  function buildTrack(pts) {
    const cum = [0], up = [0];
    for (let i = 1; i < pts.length; i++) {
      cum.push(cum[i - 1] + dist(pts[i - 1], pts[i]));
      const d = pts[i].ele - pts[i - 1].ele;
      up.push(up[i - 1] + (d > 0 ? d : 0));
    }
    return { pts, cum, up, total: cum[cum.length - 1], gain: up[up.length - 1] };
  }
  /* Projeção do ponto em cada trecho: distância lateral e posição ao longo da rota. */
  function projections(t, p) {
    const kx = R * K * Math.cos(p.lat * K), ky = R * K, out = [];
    for (let i = 0; i < t.pts.length - 1; i++) {
      const a = t.pts[i], b = t.pts[i + 1];
      const ax = (a.lon - p.lon) * kx, ay = (a.lat - p.lat) * ky;
      const dx = (b.lon - a.lon) * kx, dy = (b.lat - a.lat) * ky;
      const len = dx * dx + dy * dy;
      const f = len ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len)) : 0;
      out.push({ i, f, off: Math.hypot(ax + f * dx, ay + f * dy), along: t.cum[i] + f * (t.cum[i + 1] - t.cum[i]) });
    }
    return out;
  }
  const nearest = l => l.reduce((m, c) => (!m || c.off < m.off ? c : m), null);
  /* last = metros já percorridos (null no primeiro sinal).
     A janela evita saltar para o fim em rotas circulares (saída = chegada). */
  function match(t, p, last) {
    const all = projections(t, p), best = nearest(all);
    if (last == null) return all.find(c => c.off <= best.off + 20);
    const near = nearest(all.filter(c => c.along >= last - 150 && c.along <= last + 500));
    if (near && near.off <= 40) return near;
    if (best.off <= 30) {
      const ok = all.filter(c => c.off <= best.off + 10);
      return ok.find(c => c.along >= last) || ok[ok.length - 1];
    }
    return near || best;
  }
  const climbDone = (t, m) => t.up[m.i] + m.f * (t.up[m.i + 1] - t.up[m.i]);
  /* Ponto da rota correspondente a um resultado de match, e para que lado ele fica. */
  function pointAt(t, m) {
    const a = t.pts[m.i], b = t.pts[m.i + 1];
    return { lat: a.lat + m.f * (b.lat - a.lat), lon: a.lon + m.f * (b.lon - a.lon) };
  }
  const SIDES = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];
  function direction(from, to) {
    const deg = Math.atan2((to.lon - from.lon) * Math.cos(from.lat * K), to.lat - from.lat) / K;
    return SIDES[Math.round((deg + 360) / 45) % 8];
  }
  g.Geo = { dist, buildTrack, match, climbDone, pointAt, direction };
})(typeof window === 'undefined' ? module.exports : window);
