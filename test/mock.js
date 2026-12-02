(() => {
  const now = Date.now();
  const veri = {
    u_ayse: { kontrol: { t: now - 100000, bakiye: 60 }, hamleler: [
      { h: 'a1', z: 'ekran', k: 'kedi', m: 20, t: now - 12000 },
      { h: 'a2', z: 'afis', k: 'roket', m: 10, t: now - 60000 },
      { h: 'a3', z: 'soz', k: 's7', m: 5, t: now - 30000 }, { h: 'a4', z: 'tema', k: 'disko', m: 4, t: now - 9000 }, { h: 'a5', z: 'maskot', k: 'ordek', m: 6, t: now - 7000 }, { h: 'a6', z: 'bant', k: 'b1', m: 3, t: now - 6000 }, { h: 'a8', z: 'tac', k: 'muhtar', m: 8, t: now - 4000 }, { h: 'a9', z: 'anket', k: 'menemen', m: 3, t: now - 3500 }, { h: 'a10', z: 'ithaf', k: 'i2', m: 2, t: now - 3000, hedef: 'u_mehmet' } ], oylar: [{ a: 'u_ayse:a9', s: 0, t: now - 3000 }], lakap: 'sultan' },
    u_mehmet: { plan: 'bedava', hamleler: [
      { h: 'm1', z: 'radyo', k: 'dolmus', m: 2, t: now - 40000 },
      { h: 'm2', z: 'c1', k: 'nazar', m: 1, t: now - 20000 },
      { h: 'm3', z: 'radyo', k: 'uyku', m: 2, t: now - 15000 },
      { h: 'm4', z: 'afis', k: 'HACK', m: 10, t: now - 10000 }, { h: 'p0', z: 'piksel', k: 'kirmizi', m: 1, t: now - 2000 + 0, x: 3, y: 2 }, { h: 'p1', z: 'piksel', k: 'kirmizi', m: 1, t: now - 2000 + 1, x: 4, y: 2 }, { h: 'p2', z: 'piksel', k: 'kirmizi', m: 1, t: now - 2000 + 2, x: 3, y: 3 }, { h: 'p3', z: 'piksel', k: 'sari', m: 1, t: now - 2000 + 3, x: 4, y: 3 }, { h: 'p4', z: 'piksel', k: 'mavi', m: 1, t: now - 2000 + 4, x: 9, y: 5 } ], oylar: [{ a: 'u_ayse:a9', s: 1, t: now - 2000 }] },
    u_ben: { katilis: now - 3 * 3600e3 - 60000, hamleler: [ { h: 'b1', z: 'radyo', k: 'dugun', m: 3, t: now - 8000 }, { h: 'b2', z: 'kenar', k: 's9', m: 1, t: now - 5000 } ] },
  };
  const dinleyen = [];
  const snap = () => ({ metadata: { fromCache: false }, docs: Object.entries(veri).map(([id, d]) => ({ id, data: () => d })) });
  const db = { collection: () => ({ onSnapshot(f) { dinleyen.push(f); setTimeout(() => f(snap()), 50); return () => {}; }, doc: (id) => ({ async set(d) { veri[id] = JSON.parse(JSON.stringify(d)); dinleyen.forEach((f) => f(snap())); } }) }) };
  const user = { me: async () => ({ id: 'u_ben', name: 'Batuhan G.', avatarUrl: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 10%22%3E%3Ccircle cx=%225%22 cy=%225%22 r=%225%22 fill=%22%23cf3f93%22/%3E%3C/svg%3E', color: '#cf3f93' }), id: async () => 'u_ben', can: async () => true, profiles: async (ids) => Object.fromEntries(ids.map((i) => [i, { name: { u_ayse: 'Ayşe Y.', u_mehmet: 'Mehmet K.' }[i] || '' }])) };
  const room = { presence: async () => {}, peers: () => [1, 2, 3, 4, 5, 6, 7], onPeers: () => () => {} };
  window.claude = { use: async (n) => ({ db, user, room }[n] || null) };
})();
