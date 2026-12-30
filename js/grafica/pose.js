// ===== POSE: dove stanno mani, piedi, busto e arma in ogni momento. Coordinate del lottatore che guarda a destra:
// z = avanti, y = su, x = la sua sinistra. La mano dell'arma e' la destra (quella verso chi guarda). =====
SB.pose = (function () {
  const N = ['y', 'z', 'bx', 'bz', 'tx', 'ty', 'tz', 'hx', 'hy', 'Lx', 'Ly', 'Lz', 'Rx', 'Ry', 'Rz', 'fx', 'fy', 'fz', 'gx', 'gy', 'gz', 'pl', 'pr', 'cad', 'a', 'b', 'giro'];
  const K = {}; N.forEach(function (n, i) { K[n] = i; });
  const BASE = { y: 0.87, z: 0, bx: 0, bz: 0, tx: 0.08, ty: -0.42, tz: 0, hx: 0.03, hy: 0.3, L: [0.1, 1.31, 0.4], R: [-0.16, 1.24, 0.26], f: [0.13, 0.077, 0.24], g: [-0.14, 0.077, -0.2], pl: 0, pr: 0, cad: 0, a: 0, b: 0, giro: 0 };
  function fai(o, da) {
    const p = Object.assign({}, da || BASE, o), v = new Float32Array(N.length);
    N.forEach(function (n, i) { v[i] = p[n] || 0; });
    [['L', 'Lx'], ['R', 'Rx'], ['f', 'fx'], ['g', 'gx']].forEach(function (q) { const t = p[q[0]]; for (let j = 0; j < 3; j++) v[K[q[1]] + j] = t[j]; });
    return v;
  }
  const G = Math.PI / 180;
  const guardia = {
    genos: fai({ R: [-0.2, 1.06, 0.32], L: [0.2, 1.2, 0.34], a: 48 * G, b: -6 * G }),
    herzeg: fai({ y: 0.85, R: [-0.17, 1.0, 0.27], L: [0.1, 1.25, 0.3], a: 14 * G, b: -8 * G, f: [0.17, 0.077, 0.26], g: [-0.18, 0.077, -0.22] }),
    ricky: fai({ R: [-0.19, 1.08, 0.32], L: [0.2, 1.24, 0.32], a: 32 * G, b: -8 * G }),
    arbi: fai({ y: 0.86, tx: -0.04, ty: -0.2, R: [-0.22, 1.02, 0.2], L: [0.2, 1.12, 0.26], f: [0.13, 0.077, 0.26], g: [-0.14, 0.077, -0.22] }),
    // La Patatrakasa da sobrio: spalle chiuse, testa bassa, peso indietro
    patryk: fai({ y: 0.86, z: -0.04, tx: 0.12, ty: -0.5, hx: 0.2, hy: 0.3, L: [0.06, 1.34, 0.26], R: [-0.12, 1.2, 0.26], a: 34 * G, b: 0, f: [0.1, 0.077, 0.16], g: [-0.11, 0.077, -0.2] }),
    emma: fai({ y: 0.82, tx: 0.16, ty: -0.35, R: [-0.17, 1.12, 0.24], L: [0.1, 1.36, 0.4], f: [0.13, 0.077, 0.3], g: [-0.15, 0.077, -0.26] }),
    von: fai({ R: [-0.2, 1.08, 0.3], L: [0.14, 1.3, 0.34], a: 36 * G, b: -8 * G }),
    // Lorenza: saltella sulle punte, pugni alti, mento in su per guardare gli altri
    lorenza: fai({ y: 0.88, tx: 0.02, ty: -0.35, hx: -0.12, hy: 0.28, R: [-0.15, 1.24, 0.24], L: [0.1, 1.36, 0.34], f: [0.11, 0.077, 0.16], g: [-0.12, 0.077, -0.16] }),
    // Kiai: guardia di karate, basso e di fianco, mano aperta davanti e pugno al fianco
    peter: fai({ y: 0.85, tx: 0.05, ty: -0.45, hx: 0.02, hy: 0.4, L: [0.14, 1.28, 0.4], R: [-0.2, 1.12, 0.24], a: 32 * G, b: 0, f: [0.13, 0.077, 0.28], g: [-0.14, 0.077, -0.24] }),
    kiai: fai({ y: 0.855, z: 0.07, tx: 0.06, ty: -0.62, hx: 0.02, hy: 0.55, L: [0.1, 1.36, 0.5], R: [-0.17, 1.06, 0.18], f: [0.11, 0.077, 0.4], g: [-0.12, 0.077, -0.35] }),
    // Kevin: spada di rame alta davanti, mano aperta pronta per lo schiaffone. Edo sta con le braccia larghe
    kevin: fai({ y: 0.85, ty: -0.4, R: [-0.25, 1.09, 0.35], L: [0.18, 1.3, 0.34], a: 30 * G, b: -8 * G, f: [0.15, 0.077, 0.26], g: [-0.15, 0.077, -0.22] }),
    // Etapo: non tocca terra. Gambe morbide che pendono, mani aperte davanti
    etapo: fai({ y: 0.95, tx: 0.03, ty: -0.34, hx: 0.02, hy: 0.3, L: [0.2, 1.2, 0.4], R: [-0.27, 1.1, 0.28], f: [0.1, 0.15, 0.1], g: [-0.11, 0.18, -0.14], pl: 0.5, pr: 0.62 }),
    // Mubarak: largo e fermo, lo spadone basso davanti
    mubarak: fai({ y: 0.86, tx: 0.06, ty: -0.4, hx: 0.06, hy: 0.34, L: [0.12, 1.2, 0.34], R: [-0.22, 1.02, 0.3], a: 34 * G, b: -6 * G, f: [0.16, 0.077, 0.28], g: [-0.17, 0.077, -0.24] }),
    // Victor: spalle larghe, il portatile chiuso pronto in mano
    victor: fai({ y: 0.85, tx: 0.05, ty: -0.4, hx: 0.02, hy: 0.32, R: [-0.28, 1.1, 0.33], L: [0.2, 1.24, 0.36], a: 30 * G, b: -8 * G, f: [0.15, 0.077, 0.25], g: [-0.16, 0.077, -0.22] }),
    edo: fai({ y: 0.88, tx: 0.04, ty: -0.15, hy: 0.15, L: [0.3, 1.04, 0.26], R: [-0.3, 1.04, 0.24], f: [0.15, 0.077, 0.14], g: [-0.15, 0.077, -0.14] }),
    johan: fai({}), cappels: fai({ L: [0.12, 1.3, 0.34], R: [-0.2, 1.02, 0.3], a: 22 * G, b: -8 * G })
  };
  const g = function (id, o) { const q = {}; const b = guardia[id]; N.forEach(function (n, i) { q[n] = b[i]; }); q.L = [b[9], b[10], b[11]]; q.R = [b[12], b[13], b[14]]; q.f = [b[15], b[16], b[17]]; q.g = [b[18], b[19], b[20]]; return fai(o, q); };

  const avanti = { f: [0.13, 0.077, 0.42], g: [-0.14, 0.077, -0.32], y: 0.83 }, zen = { f: [0.12, 0.077, 0.49], g: [-0.12, 0.077, -0.33], y: 0.835, z: 0.16, pr: 0 };
  // attacchi: [preparazione, colpo]
  const colpi = {
    // Etapo: palmo destro, palmo sinistro, poi tutte e due le mani insieme. Dal palmo esce luce
    etapo: function () { return [
      [g('etapo', { R: [-0.3, 1.34, -0.02], L: [0.18, 1.26, 0.34], ty: -0.85, tx: -0.06 }), g('etapo', { R: [-0.02, 1.42, 0.74], L: [0.36, 1.1, 0.02], ty: 0.5, tx: 0.14, f: [0.1, 0.14, 0.06], g: [-0.1, 0.24, -0.3], pr: 0.85 })],
      [g('etapo', { L: [0.3, 1.34, 0.0], R: [-0.2, 1.24, 0.34], ty: 0.55, tx: -0.06 }), g('etapo', { L: [0.02, 1.42, 0.74], R: [-0.36, 1.1, 0.02], ty: -0.75, tx: 0.14, f: [0.1, 0.24, -0.26], g: [-0.1, 0.14, 0.06], pl: 0.85 })],
      [g('etapo', { y: 0.98, L: [0.26, 1.42, -0.04], R: [-0.26, 1.42, -0.04], ty: 0, tx: -0.28, hx: -0.1, hy: 0 }), g('etapo', { y: 0.93, L: [0.11, 1.34, 0.72], R: [-0.11, 1.34, 0.72], ty: 0, tx: 0.3, hx: -0.06, hy: 0, f: [0.1, 0.3, -0.34], g: [-0.1, 0.26, -0.42], pl: 0.9, pr: 0.9 })]]; },
    // Mubarak: lo spadone a due mani. Fendente dall'alto, falciata di traverso, montante da terra
    mubarak: function () { return [
      [g('mubarak', { y: 0.9, R: [-0.2, 1.72, -0.02], a: -46 * G, b: -8 * G, ty: -0.6, tx: -0.14, hx: 0.12 }), g('mubarak', Object.assign({ y: 0.82, R: [-0.05, 1.08, 0.5], a: 100 * G, b: 8 * G, ty: 0.2, tx: 0.36, hx: -0.12 }, avanti))],
      [g('mubarak', { y: 0.82, R: [-0.4, 1.2, -0.02], a: 78 * G, b: -78 * G, ty: -0.85, tx: 0.08 }), g('mubarak', Object.assign({ y: 0.84, R: [0.04, 1.22, 0.5], a: 88 * G, b: 26 * G, ty: 0.6, tx: 0.18, pr: -0.5 }, avanti))],
      [g('mubarak', { y: 0.74, R: [-0.28, 0.82, 0.02], a: 150 * G, b: -14 * G, ty: -0.7, tx: 0.34, hx: -0.2 }), g('mubarak', { y: 0.96, R: [-0.08, 1.56, 0.44], a: 30 * G, b: 6 * G, ty: 0.4, tx: -0.12, hx: 0.1, f: avanti.f, g: avanti.g, pr: -0.6 })]]; },
    // spadata, schiaffone, spadata
    // Victor: portatile di piatto dall'alto, rovescio, poi lo apre e lo richiude addosso all'altro
    victor: function () { return [
      [g('victor', { y: 0.9, R: [-0.32, 1.62, 0.04], a: -30 * G, b: -14 * G, L: [0.24, 1.22, 0.28], ty: -0.7, tx: -0.08 }), g('victor', Object.assign({ R: [-0.04, 1.3, 0.56], a: 92 * G, b: 10 * G, L: [0.36, 1.1, 0.06], ty: 0.35, tx: 0.24 }, avanti))],
      [g('victor', { R: [0.16, 1.26, 0.38], a: 60 * G, b: 60 * G, L: [0.34, 1.1, 0.16], ty: 0.7, tx: 0.02 }), g('victor', Object.assign({ R: [-0.14, 1.42, 0.58], a: 86 * G, b: -24 * G, L: [0.32, 1.06, 0.1], ty: -0.5, tx: 0.14 }, avanti))],
      [g('victor', { y: 0.86, R: [-0.3, 1.36, 0.16], a: 60 * G, b: -10 * G, L: [0.26, 1.34, 0.2], ty: -0.5, tx: -0.14 }), g('victor', Object.assign({ R: [-0.05, 1.42, 0.6], a: 90 * G, b: 8 * G, L: [0.16, 1.34, 0.56], ty: 0.15, tx: 0.24, pr: -0.5 }, avanti))]]; },
    kevin: function () { return [
      [g('kevin', { y: 0.9, R: [-0.3, 1.66, 0.02], a: -34 * G, b: -14 * G, L: [0.26, 1.24, 0.24], ty: -0.75, tx: -0.08 }), g('kevin', Object.assign({ R: [-0.02, 1.16, 0.56], a: 98 * G, b: 14 * G, L: [0.34, 1.1, 0.04], ty: 0.35, tx: 0.26 }, avanti))],
      [g('kevin', { L: [0.54, 1.52, -0.08], R: [-0.24, 1.02, 0.22], a: 40 * G, b: -20 * G, ty: 0.85, tx: -0.04 }), g('kevin', Object.assign({ L: [-0.16, 1.54, 0.56], R: [-0.38, 1.0, 0.0], a: 130 * G, b: -20 * G, ty: -0.85, tx: 0.16, hx: 0.05 }, avanti))],
      [g('kevin', { y: 0.8, R: [-0.46, 1.3, -0.14], a: 84 * G, b: -60 * G, L: [0.2, 1.26, 0.3], ty: -1.0, tx: 0.06 }), g('kevin', Object.assign({ R: [0.06, 1.36, 0.56], a: 88 * G, b: 24 * G, L: [0.42, 1.2, -0.08], ty: 0.75, tx: 0.16, pr: -0.5 }, avanti))]]; },
    pugni: function (id) { return [
      [g(id, { L: [0.14, 1.3, 0.24], ty: -0.2 }), g(id, Object.assign({ L: [0.0, 1.42, 0.74], ty: -0.75, tx: 0.14, R: [-0.12, 1.34, 0.22] }, avanti))],
      [g(id, { R: [-0.26, 1.28, 0.02], ty: -0.75 }), g(id, Object.assign({ R: [0.0, 1.42, 0.76], ty: 0.5, tx: 0.18, L: [0.14, 1.36, 0.3], pr: -0.5 }, avanti))],
      [g(id, { y: 0.78, R: [-0.2, 0.95, 0.08], tx: 0.22, ty: -0.6 }), g(id, { y: 0.93, R: [-0.02, 1.64, 0.52], L: [0.2, 1.2, 0.22], tx: -0.08, ty: 0.4, pr: -0.5, f: avanti.f, g: avanti.g })]]; },
    genos: function () { return [
      [g('genos', { R: [-0.24, 1.14, 0.0], a: 86 * G, ty: -0.7 }), g('genos', Object.assign({ R: [-0.06, 1.28, 0.58], a: 88 * G, b: 4 * G, ty: 0.4, tx: 0.2, L: [0.36, 1.05, 0.0] }, avanti))],
      [g('genos', { R: [-0.24, 1.6, 0.04], a: -25 * G, ty: -0.5 }), g('genos', Object.assign({ R: [-0.06, 1.1, 0.56], a: 112 * G, ty: 0.35, tx: 0.26, L: [0.32, 1.15, 0.05] }, avanti))],
      [g('genos', { y: 0.78, R: [-0.3, 0.92, -0.12], a: 140 * G, ty: -0.7, tx: 0.2 }), g('genos', { y: 0.92, R: [-0.08, 1.55, 0.5], a: 42 * G, ty: 0.45, tx: -0.05, L: [0.34, 1.1, 0], f: avanti.f, g: avanti.g })]]; },
    // Arbi non usa mai i pugni: il corpo carica e la faccia parte da sola (vedi vista.js)
    arbi: function () { return [
      [g('arbi', { tx: -0.26, ty: -0.45, hx: -0.15, hy: -0.4, R: [-0.34, 1.0, -0.1], L: [0.34, 1.02, -0.06] }), g('arbi', Object.assign({ tx: 0.26, ty: 0.35, hx: 0, hy: 0.3, R: [-0.36, 0.95, -0.22], L: [0.36, 0.98, -0.2] }, avanti))],
      [g('arbi', { tx: -0.26, ty: 0.45, hx: -0.15, hy: 0.4, R: [-0.34, 1.0, -0.06], L: [0.34, 1.02, -0.1] }), g('arbi', Object.assign({ tx: 0.26, ty: -0.35, hx: 0, hy: -0.3, R: [-0.36, 0.95, -0.2], L: [0.36, 0.98, -0.22] }, avanti))],
      [g('arbi', { y: 0.92, tx: -0.42, ty: 0, hx: -0.4, R: [-0.4, 1.2, -0.05], L: [0.4, 1.2, -0.05] }), g('arbi', { y: 0.8, tx: 0.5, ty: 0, hx: 0.15, R: [-0.4, 0.95, -0.24], L: [0.4, 0.95, -0.24], f: avanti.f, g: avanti.g, pr: -0.5 })]]; },
    // Cappels con la canna gigante: affondo con la brace, rovescio col filtro, bastonata dall'alto
    cappels: function () { return [
      [g('cappels', { R: [-0.3, 1.1, -0.04], a: 80 * G, b: -6 * G, ty: -0.7 }), g('cappels', Object.assign({ R: [-0.31, 1.2, 0.36], a: 86 * G, b: 5 * G, ty: -0.2, tx: 0.14 }, avanti))],
      [g('cappels', { R: [-0.24, 1.3, 0.16], a: 10 * G, b: -30 * G, ty: -0.2 }), g('cappels', Object.assign({ R: [-0.32, 1.2, 0.34], a: -84 * G, b: -4 * G, ty: 0.15, tx: 0.12 }, avanti))],
      [g('cappels', { y: 0.93, R: [-0.2, 1.66, 0.12], a: -50 * G, b: -8 * G, ty: -0.2, tx: -0.2, hx: -0.12 }), g('cappels', { y: 0.78, R: [-0.31, 1.02, 0.4], a: 90 * G, b: 6 * G, ty: 0.1, tx: 0.18, hx: -0.05, f: avanti.f, g: avanti.g, pr: -0.5 })]]; },
    // La Patatrakasa con la bottiglia rotta: da sobrio taglietti prudenti e un affondo
    patryk: function () { return [
      [g('patryk', { R: [-0.32, 1.4, 0.02], a: -14 * G, b: -10 * G, ty: -0.7, hx: 0.1 }), g('patryk', Object.assign({ R: [0.0, 1.32, 0.54], a: 92 * G, b: 18 * G, ty: 0.3, tx: 0.18, hx: 0.1, z: 0, L: [0.24, 1.2, 0.16] }, avanti))],
      [g('patryk', { R: [0.1, 1.28, 0.3], a: 66 * G, b: 46 * G, ty: 0.4, tx: 0.12 }), g('patryk', Object.assign({ R: [-0.2, 1.38, 0.56], a: 86 * G, b: -16 * G, ty: -0.35, tx: 0.14, z: 0, L: [0.26, 1.14, 0.1] }, avanti))],
      [g('patryk', { y: 0.8, R: [-0.3, 1.12, -0.06], a: 88 * G, b: 0, ty: -0.75, tx: 0.14 }), g('patryk', Object.assign({ R: [-0.03, 1.26, 0.66], a: 90 * G, b: 0, ty: 0.45, tx: 0.14, z: 0, L: [0.3, 1.1, -0.02], pr: -0.5 }, avanti))]]; },
    // Von: il telescopio di Kai come una mazza, dall'alto e di rovescio
    von: function () { return [
      [g('von', { R: [-0.28, 1.5, 0.02], a: -34 * G, b: -8 * G, ty: -0.6 }), g('von', Object.assign({ R: [-0.1, 1.2, 0.54], a: 86 * G, b: 6 * G, ty: 0.35, tx: 0.2, L: [0.32, 1.1, 0.02] }, avanti))],
      [g('von', { R: [0.06, 1.2, 0.22], a: 70 * G, b: 58 * G, ty: 0.5 }), g('von', Object.assign({ R: [-0.22, 1.38, 0.54], a: 84 * G, b: -14 * G, ty: -0.35, tx: 0.12, L: [0.3, 1.12, 0.06] }, avanti))],
      [g('von', { y: 0.92, R: [-0.16, 1.84, 0.02], L: [0.0, 1.76, 0.06], a: -50 * G, ty: -0.2, tx: -0.2, hx: -0.12 }), g('von', { y: 0.78, R: [-0.06, 1.04, 0.52], L: [0.05, 1.12, 0.46], a: 100 * G, ty: 0.05, tx: 0.36, f: avanti.f, g: avanti.g, pr: -0.5 })]]; },
    emma: function () { return [
      [g('emma', { R: [-0.44, 1.5, 0.06], L: [0.16, 1.25, 0.3], ty: -0.75, tx: 0.05 }), g('emma', Object.assign({ R: [0.12, 1.26, 0.56], L: [0.3, 1.1, 0.02], ty: 0.6, tx: 0.24 }, avanti))],
      [g('emma', { L: [0.44, 1.52, 0.04], R: [-0.14, 1.2, 0.3], ty: 0.6, tx: 0.05 }), g('emma', Object.assign({ L: [-0.12, 1.28, 0.56], R: [-0.32, 1.1, 0.0], ty: -0.7, tx: 0.22 }, avanti))],
      [g('emma', { y: 0.92, L: [0.36, 1.76, 0.12], R: [-0.36, 1.76, 0.12], ty: 0, tx: -0.2, hx: -0.12 }), g('emma', { y: 0.76, L: [-0.07, 1.08, 0.54], R: [0.07, 1.0, 0.54], ty: 0, tx: 0.42, hx: -0.15, f: avanti.f, g: avanti.g, pr: -0.5 })]]; },
    ricky: function () { return [
      [g('ricky', { R: [-0.3, 1.42, 0.02], a: -30 * G, b: 20 * G, ty: -0.7 }), g('ricky', Object.assign({ R: [-0.06, 1.16, 0.52], a: 108 * G, b: 12 * G, ty: 0.4, tx: 0.22, L: [0.34, 1.12, 0] }, avanti))],
      [g('ricky', { R: [-0.34, 0.9, -0.06], a: 150 * G, b: -10 * G, ty: -0.8, tx: 0.1 }), g('ricky', Object.assign({ R: [-0.04, 1.46, 0.5], a: 52 * G, b: 10 * G, ty: 0.45, tx: 0.02, L: [0.34, 1.05, 0.02] }, avanti))],
      [g('ricky', { y: 0.92, R: [-0.12, 1.86, 0.06], L: [0.02, 1.78, 0.1], a: -55 * G, ty: -0.2, tx: -0.2, hx: -0.15 }), g('ricky', { y: 0.76, R: [-0.05, 0.98, 0.52], L: [0.05, 1.08, 0.46], a: 104 * G, ty: 0.05, tx: 0.42, f: avanti.f, g: avanti.g, pr: -0.5 })]]; },
    // Lorenza: solo calci. Stinco, fianco, e il terzo saltando piu' in alto che puo'
    lorenza: function () { return [
      [g('lorenza', { y: 0.86, tx: -0.05, ty: -0.2, R: [-0.3, 1.16, 0.08], L: [0.2, 1.3, 0.28], g: [-0.1, 0.4, 0.1], f: [0.1, 0.077, 0.02], pr: -0.5 }), g('lorenza', { y: 0.85, z: 0.05, bx: -0.12, tx: -0.14, ty: 0.15, R: [-0.4, 1.1, -0.08], L: [0.3, 1.26, 0.12], f: [0.1, 0.077, -0.02], g: [-0.05, 0.42, 0.86], pr: 0.7 })],
      [g('lorenza', { y: 0.86, tx: -0.05, ty: 0.2, R: [-0.2, 1.3, 0.26], L: [0.3, 1.16, 0.08], f: [0.1, 0.72, 0.28], g: [-0.1, 0.077, 0.02], pl: -0.5 }), g('lorenza', { y: 0.88, z: 0.05, bx: -0.28, tx: -0.16, ty: -0.2, R: [-0.3, 1.26, 0.12], L: [0.42, 1.06, -0.08], g: [-0.1, 0.077, -0.02], f: [0.05, 0.98, 0.84], pl: 1.1 })],
      [g('lorenza', { y: 0.76, tx: 0.25, ty: -0.2, R: [-0.3, 1.0, -0.1], L: [0.3, 1.0, -0.1], f: [0.12, 0.077, 0.04], g: [-0.12, 0.077, -0.1] }), g('lorenza', { y: 1.02, z: 0.04, bx: -0.4, tx: -0.24, ty: 0.15, hx: 0.2, R: [-0.46, 1.3, -0.1], L: [0.44, 1.36, 0.0], f: [0.1, 0.34, -0.12], g: [-0.04, 1.42, 0.74], pr: 1.2, pl: 0.6 })]]; },
    // Kiai: pugno diretto, taglio di mano, gomitata, e il calcio girato in volo che chiude
    // Peter col machete: fendente, rovescio, affondo, e il backflip che calcia mentre torna indietro
    peter: function () { return [
      [g('peter', { R: [-0.27, 1.74, 0.02], a: -32 * G, b: -22 * G, L: [0.12, 1.3, 0.42], ty: -0.75, hy: 0.45 }), g('peter', Object.assign({ R: [0.05, 1.12, 0.5], a: 104 * G, b: 34 * G, L: [0.26, 1.08, -0.06], ty: 0.35, tx: 0.2, hy: -0.2 }, avanti))],
      [g('peter', { R: [0.2, 1.24, 0.3], a: 60 * G, b: 66 * G, L: [0.2, 1.22, 0.1], ty: 0.65, hy: -0.4 }), g('peter', Object.assign({ R: [-0.22, 1.4, 0.54], a: 90 * G, b: -26 * G, L: [0.3, 1.16, 0.14], ty: -0.5, tx: 0.08, hy: 0.4 }, avanti))],
      [g('peter', { R: [-0.25, 1.14, -0.06], a: 88 * G, b: 0, L: [0.08, 1.36, 0.44], ty: -0.8, hy: 0.5 }), g('peter', Object.assign({ R: [-0.03, 1.32, 0.56], a: 90 * G, b: 0, L: [0.26, 1.14, -0.08], ty: 0.35, tx: 0.24, hy: -0.2 }, avanti))],
      [g('peter', { y: 0.74, tx: 0.3, ty: 0, hx: 0, hy: 0, R: [-0.3, 1.0, -0.2], a: 150 * G, b: -10 * G, L: [0.3, 1.0, -0.2], f: [0.12, 0.077, 0.1], g: [-0.13, 0.077, -0.06] }), g('peter', { y: 0.96, tx: -0.22, ty: 0, hx: -0.3, hy: 0, R: [-0.34, 1.7, 0.02], a: -30 * G, b: -30 * G, L: [0.34, 1.72, 0.0], f: [0.1, 0.32, 0.26], g: [-0.09, 0.12, 0.3], pl: 0.5, pr: 0.5 })]]; },
    kiai: function () { return [
      // zenkutsu: il bacino va avanti sul ginocchio davanti e la gamba dietro si stende
      [g('kiai', { R: [-0.23, 1.06, -0.02], L: [0.08, 1.38, 0.5], ty: -0.75 }), g('kiai', Object.assign({ R: [-0.02, 1.4, 0.74], L: [0.22, 1.06, 0.08], ty: 0.45, tx: 0.1, hy: -0.3 }, zen))],
      [g('kiai', { L: [-0.12, 1.6, 0.24], R: [-0.06, 1.28, 0.46], ty: 0.5, hy: -0.35, z: 0.1 }), g('kiai', Object.assign({ L: [0.08, 1.52, 0.74], R: [-0.22, 1.06, 0.1], ty: -0.55, tx: 0.06, hy: 0.45 }, zen))],
      [g('kiai', { R: [-0.3, 1.24, 0.04], L: [0.1, 1.36, 0.46], ty: -0.7 }), g('kiai', Object.assign({ R: [0.13, 1.45, 0.3], L: [0.2, 1.1, 0.16], ty: 0.95, tx: 0.14, hy: -0.6 }, zen))],
      // calcio girato in salto: gira raccolto col ginocchio alto, poi stende la gamba al viso
      [g('kiai', { y: 0.94, z: 0.02, tx: 0.12, ty: 0.25, hx: 0.06, hy: -0.15, R: [-0.14, 1.26, 0.26], L: [0.13, 1.32, 0.3], f: [0.06, 0.077, 0.03], g: [-0.09, 0.6, 0.24], pr: 0.35, giro: Math.PI * 2 }), g('kiai', { y: 0.98, z: 0.05, bx: -0.26, tx: -0.2, ty: -0.25, hx: 0.24, hy: 0.25, R: [-0.38, 1.16, -0.06], L: [0.2, 1.34, 0.26], f: [0.08, 0.2, -0.12], g: [-0.04, 1.36, 0.84], pr: 0.75, pl: 0.75, giro: Math.PI * 2 })]]; },
    herzeg: function () { return [
      [g('herzeg', { R: [-0.26, 1.08, -0.08], a: 82 * G, ty: -0.7 }), g('herzeg', Object.assign({ R: [-0.12, 1.2, 0.34], a: 86 * G, ty: -0.25, tx: 0.18 }, avanti))],
      [g('herzeg', { R: [-0.2, 1.42, 0.2], a: -28 * G, tx: -0.12 }), g('herzeg', Object.assign({ R: [-0.1, 1.08, 0.38], a: 84 * G, tx: 0.28, ty: -0.3 }, avanti))],
      [g('herzeg', { R: [-0.3, 1.1, 0.05], a: 70 * G, b: -30 * G, ty: -0.8, giro: 0 }), g('herzeg', { R: [-0.1, 1.25, 0.4], a: 78 * G, ty: 0.1, tx: 0.12, giro: Math.PI * 2, f: avanti.f, g: avanti.g })]]; }
  };
  const C = { mubarak: colpi.mubarak(), etapo: colpi.etapo(), kevin: colpi.kevin(), victor: colpi.victor(), genos: colpi.genos(), herzeg: colpi.herzeg(), ricky: colpi.ricky(), emma: colpi.emma(), arbi: colpi.arbi(), patryk: colpi.patryk(), von: colpi.von(), lorenza: colpi.lorenza(), kiai: colpi.kiai(), peter: colpi.peter(), johan: colpi.pugni('johan'), cappels: colpi.cappels() };

  const parata = {
    // Genos apre l'ombrello davanti a se'
    genos: g('genos', { y: 0.82, R: [-0.05, 1.22, 0.24], a: 84 * G, b: 0, L: [0.12, 1.1, 0.2], tx: 0.16, ty: -0.1, hx: 0.12 }),
    // Herzeg tende l'asta di traverso con due mani
    herzeg: g('herzeg', { y: 0.82, R: [-0.24, 1.02, 0.44], a: 4 * G, b: 38 * G, tx: 0.1, ty: 0.0, hx: 0.06, hy: 0 }),
    patryk: g('patryk', { y: 0.78, R: [-0.08, 1.38, 0.36], a: 8 * G, b: 12 * G, L: [0.06, 1.56, 0.3], tx: 0.26, ty: 0, hx: 0.4, hy: 0 }),
    von: g('von', { y: 0.82, R: [-0.3, 1.2, 0.42], L: [0.2, 1.42, 0.32], a: 8 * G, b: 56 * G, tx: 0.14, ty: 0, hx: 0.12, hy: 0 }),
    // Arbi gonfia la faccia come uno scudo
    arbi: g('arbi', { y: 0.82, tx: 0.1, ty: 0, hx: 0.05, hy: 0, R: [-0.3, 1.0, 0.1], L: [0.3, 1.0, 0.1] }),
    // Emma incrocia gli artigli davanti al viso
    emma: g('emma', { y: 0.8, L: [-0.1, 1.42, 0.3], R: [0.1, 1.36, 0.35], tx: 0.14, ty: 0, hx: 0.14, hy: 0 }),
    // Ricky tiene la spada-pennello di traverso, l'altra mano dietro la lama
    ricky: g('ricky', { y: 0.82, R: [-0.34, 1.2, 0.42], L: [0.2, 1.4, 0.3], a: 10 * G, b: 58 * G, tx: 0.14, ty: 0, hx: 0.12, hy: 0 }),
    lorenza: g('lorenza', { y: 0.76, R: [0.04, 1.5, 0.26], L: [-0.03, 1.36, 0.3], tx: 0.24, ty: 0, hx: 0.3, hy: 0 }),
    // Peter tiene il machete di traverso davanti al viso, l'altra mano regge la lama
    peter: g('peter', { y: 0.82, R: [-0.15, 1.33, 0.4], a: 6 * G, b: 38 * G, L: [0.13, 1.66, 0.42], tx: 0.06, ty: 0, hx: 0.14, hy: 0 }),
    // Kiai incrocia i polsi in alto, come nel karate
    kiai: g('kiai', { y: 0.76, R: [0.07, 1.52, 0.38], L: [-0.06, 1.56, 0.34], tx: 0.08, ty: 0, hx: 0.18, hy: 0 }),
    // Kevin tiene la spada di traverso, una mano sulla lama
    etapo: g('etapo', { y: 0.92, L: [0.05, 1.46, 0.4], R: [-0.1, 1.24, 0.44], tx: 0.02, ty: -0.1, hx: 0.12, hy: 0.05 }),
    mubarak: g('mubarak', { y: 0.82, R: [-0.32, 1.14, 0.42], L: [0.2, 1.5, 0.34], a: 10 * G, b: 52 * G, tx: 0.12, ty: 0, hx: 0.16, hy: 0 }),
    // Victor alza il portatile come uno scudo
    victor: g('victor', { y: 0.81, R: [-0.07, 1.3, 0.42], a: 4 * G, b: 6 * G, L: [0.16, 1.42, 0.36], tx: 0.12, ty: -0.05, hx: 0.2, hy: 0 }),
    kevin: g('kevin', { y: 0.82, R: [-0.33, 1.2, 0.42], L: [0.2, 1.42, 0.32], a: 10 * G, b: 58 * G, tx: 0.14, ty: 0, hx: 0.14, hy: 0 }),
    // Johan e Cappels si coprono col braccio
    johan: g('johan', { y: 0.82, R: [-0.03, 1.6, 0.34], L: [0.1, 1.24, 0.3], tx: 0.18, ty: 0.12, hx: 0.3, hy: -0.1 }),
    // Cappels mette la canna di traverso
    cappels: g('cappels', { y: 0.82, R: [-0.26, 1.06, 0.44], a: 4 * G, b: 40 * G, tx: 0.1, ty: 0, hx: 0.08, hy: 0 })
  };
  const altre = function (id) { return {
    salto: g(id, { y: 0.92, f: [0.14, 0.42, 0.2], g: [-0.14, 0.34, -0.1], pl: -0.4, pr: -0.6, tx: 0.2 }),
    colpito: g(id, { y: 0.84, bx: -0.1, tx: -0.34, ty: -0.1, hx: -0.42, hy: 0, L: [0.42, 1.16, 0.22], R: [-0.44, 1.12, 0.14], f: [0.15, 0.077, 0.32], g: [-0.16, 0.077, -0.3] }),
    piegato: g(id, { y: 0.8, bx: 0.1, tx: 0.55, ty: -0.2, hx: 0.3, L: [0.14, 0.98, 0.32], R: [-0.14, 1.0, 0.3], f: [0.15, 0.077, 0.24], g: [-0.16, 0.077, -0.28] }),
    // accucciato: il busto scende sotto i pugni, il tallone dietro si alza
    giu: g(id, { y: 0.47, z: -0.04, bx: 0.12, tx: 0.5, ty: -0.25, hx: -0.42, hy: 0.15, L: [0.16, 0.92, 0.36], R: [-0.24, 0.76, 0.26], f: [0.18, 0.077, 0.24], g: [-0.19, 0.15, -0.3], pr: -0.8 }),
    schiva: g(id, { y: 0.78, bx: -0.12, tx: -0.42, ty: -0.5, hx: -0.1, g: [-0.16, 0.077, -0.42] }),
    terra: g(id, { y: 0.88, tx: 0, ty: 0, hx: -0.1, hy: 0.4, L: [0.52, 1.36, -0.05], R: [-0.54, 1.3, -0.04], f: [0.16, 0.12, 0.16], g: [-0.2, 0.077, 0.0], cad: 1, a: 100 * G, b: -60 * G }),
    scivola: g(id, { y: 0.6, tx: -0.62, ty: 0, hx: 0.2, hy: 0, L: [0.46, 1.12, 0.02], R: [-0.46, 1.2, 0.0], f: [0.15, 0.62, 0.62], g: [-0.14, 0.42, 0.6], pl: 0.7, pr: 0.6, a: 60 * G, b: -60 * G }),
    seduto: g(id, { y: 0.17, z: -0.05, tx: -0.22, ty: 0, hx: -0.42, hy: 0.1, L: [0.34, 0.24, -0.26], R: [-0.34, 0.24, -0.26], f: [0.17, 0.1, 0.62], g: [-0.17, 0.1, 0.56], pl: 0.35, pr: 0.35, a: 88 * G, b: 0 }),
    rialza: g(id, { y: 0.55, tx: 0.5, L: [0.2, 0.75, 0.3], R: [-0.2, 0.7, 0.2], f: [0.15, 0.077, 0.28], g: [-0.15, 0.185, -0.26], pr: -1.05 }),
    // calcio volante, spazzata bassa, corpo che vola all'indietro
    volante: g(id, { y: 0.9, bx: -0.42, tx: 0.1, ty: 0.15, hx: 0.25, L: [0.36, 1.2, 0.05], R: [-0.42, 1.12, -0.1], a: 130 * G, f: [0.1, 0.5, 0.05], g: [-0.05, 0.98, 0.88], pl: -0.9, pr: 1.1 }),
    spazza0: g(id, { y: 0.52, tx: 0.5, ty: -0.5, hx: -0.2, L: [0.16, 0.9, 0.42], R: [-0.32, 0.72, 0.16], a: (id === 'herzeg' || id === 'cappels' ? 0 : 100) * G, b: (id === 'herzeg' || id === 'cappels' ? 0 : -60) * G, f: [0.14, 0.077, 0.12], g: [-0.2, 0.18, -0.42], pr: -1.0, giro: 0 }),
    spazza1: g(id, { y: 0.46, bx: -0.12, tx: 0.42, ty: 0.3, hx: -0.15, L: [0.4, 0.8, 0.1], R: [-0.42, 0.7, -0.08], a: (id === 'herzeg' || id === 'cappels' ? 0 : 100) * G, b: (id === 'herzeg' || id === 'cappels' ? 0 : -60) * G, f: [0.12, 0.077, -0.06], g: [-0.06, 0.13, 0.9], pr: 0.5, giro: Math.PI * 2 }),
    volato: g(id, { y: 0.88, bx: 0.1, tx: -0.45, hx: -0.4, L: [0.46, 1.42, 0.3], R: [-0.48, 1.36, 0.28], f: [0.16, 0.24, 0.42], g: [-0.18, 0.3, 0.36], pl: 0.4, pr: 0.4, cad: 0.62, a: 120 * G, b: -50 * G }),
    parla: g(id, { tx: 0.16, ty: -0.25, hx: -0.1, hy: 0.15, L: [0.14, 1.38, 0.52] }),
    parla2: g(id, { tx: 0.24, ty: -0.1, hx: -0.18, hy: 0.05, L: [0.3, 1.52, 0.44] }),
    // calcio frontale: ginocchio al petto, poi la gamba dietro si stende
    carica: g(id, { y: 0.86, bx: -0.05, tx: -0.02, ty: -0.2, hx: 0.05, L: [0.2, 1.3, 0.32], R: [-0.3, 1.12, 0.1], a: 10 * G, f: [0.1, 0.077, 0.02], g: [-0.1, 0.74, 0.34], pr: -0.5 }),
    calcia: g(id, { y: 0.88, z: 0.04, bx: -0.32, tx: -0.12, ty: 0.1, hx: 0.2, L: [0.34, 1.16, 0.02], R: [-0.4, 1.02, -0.06], a: 20 * G, f: [0.1, 0.077, -0.02], g: [-0.05, 1.08, 0.86], pr: 1.25 }),
    // su chi e' a terra: il pestone, e il colpo portato in basso
    pesta1: g(id, { y: 0.8, z: 0.12, bx: -0.05, tx: 0.3, ty: 0.05, hx: 0.3, L: [0.36, 1.1, 0.14], R: [-0.4, 1.02, 0.02], a: 20 * G, f: [0.12, 0.077, -0.06], g: [-0.05, 0.3, 0.66], pr: 0.1 }),
    giu0: g(id, { y: 0.78, tx: 0.2, ty: -0.45, hx: 0.3, L: [0.16, 1.26, 0.32], R: [-0.26, 1.46, 0.1], a: 40 * G, b: 0, f: [0.14, 0.077, 0.34], g: [-0.16, 0.12, -0.32], pr: -0.5 }),
    giu1: g(id, { y: 0.52, z: 0.08, tx: 0.72, ty: 0.3, hx: 0.05, L: [0.24, 0.72, 0.2], R: [-0.06, 0.5, 0.66], a: 118 * G, b: 0, f: [0.15, 0.077, 0.36], g: [-0.16, 0.17, -0.4], pr: -0.95 }),
    giu2: g(id, { y: 0.54, z: 0.08, tx: 0.7, ty: -0.45, hx: 0.05, L: [0.04, 0.46, 0.66], R: [-0.28, 0.8, 0.14], a: 60 * G, b: 0, f: [0.15, 0.077, 0.36], g: [-0.16, 0.17, -0.4], pr: -0.95 }),
    tirato: g(id, { y: 0.78, bx: -0.12, tx: -0.62, ty: 0, hx: -0.62, hy: 0, L: [0.3, 1.36, 0.1], R: [-0.3, 1.36, 0.1], f: [0.14, 0.077, 0.34], g: [-0.14, 0.077, -0.16] }),
    limp: g(id, { y: 0.87, tx: -0.42, ty: 0, hx: -0.6, hy: 0.1, L: [0.4, 1.3, -0.42], R: [-0.42, 1.36, -0.36], f: [0.14, 0.26, -0.34], g: [-0.15, 0.32, -0.42], pl: -0.6, pr: -0.6 }),
    maniSu: g(id, { y: 0.9, tx: 0, ty: 0, hx: 0, hy: 0, L: [0.36, 1.78, 0.06], R: [-0.36, 1.78, 0.06], f: [0.13, 0.077, 0.02], g: [-0.13, 0.077, 0.0] }),
    // ipnotizzato: il pugno si allontana e poi gli torna in faccia
    daSolo0: g(id, { y: 0.88, tx: -0.04, ty: -0.2, hx: 0.08, hy: 0.1, L: [0.3, 0.98, 0.1], R: [-0.34, 1.3, 0.46], f: [0.13, 0.077, 0.08], g: [-0.13, 0.077, -0.08] }),
    daSolo1: g(id, { y: 0.85, bx: -0.06, tx: -0.24, ty: 0.25, hx: -0.4, hy: 0.35, L: [0.42, 1.06, 0.12], R: [-0.07, 1.6, 0.21], f: [0.14, 0.077, 0.18], g: [-0.14, 0.077, -0.22] }),
    asse: g(id, { y: 0.93, tx: 0, ty: 0, hx: 0, hy: 0, L: [0.24, 0.92, 0.0], R: [-0.24, 0.92, 0.0], f: [0.09, 0.077, 0.02], g: [-0.09, 0.077, 0.0] }),
    statua: g(id, { y: 0.92, bx: 0.03, tx: -0.08, ty: 0.25, tz: -0.06, hx: -0.12, hy: 0.35, L: [0.44, 1.78, 0.1], R: [-0.3, 0.97, 0.03], f: [0.1, 0.077, 0.16], g: [-0.12, 0.077, -0.06] }),
    orrore: g(id, { y: 0.88, tx: -0.06, ty: 0, hx: 0.2, hy: 0, L: [0.16, 1.36, 0.38], R: [-0.16, 1.36, 0.38], f: [0.12, 0.077, 0.08], g: [-0.12, 0.077, -0.06] }),
    svenuto: g(id, { y: 0.9, tx: -0.08, ty: 0, hx: -0.25, hy: 0.2, L: [0.44, 1.5, 0.0], R: [-0.46, 1.3, 0.02], f: [0.14, 0.077, 0.02], g: [-0.13, 0.077, 0.0] }),
    guardaGiu: g(id, { y: 0.86, tx: 0.2, ty: 0, hx: 0.55, hy: 0, L: [0.42, 1.06, 0.2], R: [-0.42, 1.08, 0.2], f: [0.12, 0.077, 0.1], g: [-0.12, 0.077, -0.08] }),
    // le mutande tirate su da dietro: in punta di piedi, braccia al vento
    tirato0: g(id, { y: 0.93, tx: -0.08, ty: 0.12, hx: -0.34, hy: 0.1, L: [0.46, 1.5, 0.22], R: [-0.42, 1.16, 0.28], f: [0.07, 0.16, 0.05], g: [-0.07, 0.14, -0.03], pl: -0.95, pr: -0.95 }),
    tirato1: g(id, { y: 0.93, tx: -0.08, ty: -0.12, hx: -0.34, hy: -0.1, L: [0.42, 1.16, 0.28], R: [-0.46, 1.5, 0.22], f: [0.07, 0.14, -0.03], g: [-0.07, 0.16, 0.05], pl: -0.95, pr: -0.95 }),
    tasta: g(id, { y: 0.88, tx: 0.02, ty: 0, hx: -0.12, hy: 0, L: [0.2, 1.6, 0.14], R: [-0.2, 1.6, 0.14], f: [0.11, 0.077, 0.08], g: [-0.11, 0.077, -0.06] }),
    beveV0: g(id, { y: 0.9, tx: -0.14, ty: 0.08, hx: -0.42, hy: 0, L: [0.46, 1.42, 0.2], R: [-0.42, 1.12, 0.24], f: [0.11, 0.09, 0.08], g: [-0.11, 0.077, -0.06] }),
    beveV1: g(id, { y: 0.9, tx: -0.14, ty: -0.08, hx: -0.42, hy: 0, L: [0.42, 1.12, 0.24], R: [-0.46, 1.42, 0.2], f: [0.11, 0.077, -0.02], g: [-0.11, 0.09, 0.06] }),
    tondo0: g(id, { y: 0.93, tx: -0.04, ty: 0, hx: -0.06, hy: 0.1, L: [0.5, 1.4, 0.12], R: [-0.5, 1.2, 0.12], f: [0.13, 0.13, 0.12], g: [-0.13, 0.13, -0.08], pl: -0.6, pr: -0.6 }),
    tondo1: g(id, { y: 0.93, tx: -0.04, ty: 0, hx: -0.06, hy: -0.1, L: [0.5, 1.2, 0.12], R: [-0.5, 1.4, 0.12], f: [0.13, 0.13, -0.08], g: [-0.13, 0.13, 0.12], pl: -0.6, pr: -0.6 }),
    secco: g(id, { y: 0.9, tx: -0.04, ty: 0, hx: -0.1, hy: 0, L: [0.42, 1.02, 0.08], R: [-0.42, 1.02, 0.08], f: [0.1, 0.077, 0.06], g: [-0.1, 0.077, -0.04] }),
    piangeM: g(id, { y: 0.84, tx: -0.02, ty: 0, hx: -0.3, hy: 0, L: [0.3, 0.98, 0.16], R: [-0.3, 0.98, 0.16], f: [0.1, 0.077, 0.1], g: [-0.1, 0.077, -0.06] }),
    tastoni0: g(id, { y: 0.87, tx: 0.06, ty: 0.16, hx: -0.16, hy: 0.2, L: [0.18, 1.34, 0.5], R: [-0.24, 1.2, 0.42], f: [0.11, 0.12, 0.16], g: [-0.11, 0.077, -0.08], pl: 0.1 }),
    tastoni1: g(id, { y: 0.87, tx: 0.06, ty: -0.16, hx: -0.16, hy: -0.2, L: [0.24, 1.2, 0.42], R: [-0.18, 1.34, 0.5], f: [0.11, 0.077, -0.08], g: [-0.11, 0.12, 0.16], pr: 0.1 }),
    copre: g(id, { y: 0.84, tx: 0.22, ty: 0, hx: -0.02, hy: 0, L: [0.05, 0.86, 0.24], R: [-0.05, 0.9, 0.26], f: [0.085, 0.077, 0.06], g: [-0.085, 0.077, -0.05] }),
    fugge0: g(id, { y: 0.85, tx: 0.28, ty: 0.1, hx: -0.1, hy: 0, L: [0.05, 0.86, 0.26], R: [-0.05, 0.9, 0.28], f: [0.09, 0.2, 0.2], g: [-0.09, 0.077, -0.1], pl: 0.2 }),
    fugge1: g(id, { y: 0.85, tx: 0.28, ty: -0.1, hx: -0.1, hy: 0, L: [0.05, 0.86, 0.26], R: [-0.05, 0.9, 0.28], f: [0.09, 0.077, -0.1], g: [-0.09, 0.2, 0.2], pr: 0.2 }),
    ginocchio: g(id, id === 'lorenza' ? { y: 0.86, tx: 0.16, ty: 0, hx: 0.42, hy: 0, L: [0.08, 1.12, 0.3], R: [-0.08, 1.12, 0.3], f: [0.09, 0.077, 0.05], g: [-0.09, 0.077, -0.03] } : { y: 0.5, z: 0.02, tx: 0.2, ty: 0, hx: 0.46, hy: 0, L: [0.3, 0.72, 0.16], R: [-0.3, 0.72, 0.16], f: [0.12, 0.11, -0.44], g: [-0.13, 0.11, -0.44], pl: 1.1, pr: 1.1 }),
    prega: g(id, id === 'lorenza' ? { y: 0.88, tx: -0.06, ty: 0, hx: -0.4, hy: 0, L: [0.05, 1.22, 0.28], R: [-0.05, 1.22, 0.28], f: [0.09, 0.077, 0.05], g: [-0.09, 0.077, -0.03] } : { y: 0.5, z: 0.02, tx: -0.04, ty: 0, hx: -0.42, hy: 0, L: [0.045, 0.92, 0.3], R: [-0.045, 0.92, 0.3], f: [0.12, 0.11, -0.44], g: [-0.13, 0.11, -0.44], pl: 1.1, pr: 1.1 }),
    siede: g(id, id === 'lorenza' ? { y: 0.92, tx: 0.02, ty: 0, hx: 0.05, hy: 0, L: [0.2, 0.94, 0.12], R: [-0.2, 0.94, 0.12], f: [0.1, 0.077, 0.05], g: [-0.1, 0.077, -0.03] } : { y: 0.17, z: -0.05, tx: 0.06, ty: 0, hx: 0.05, hy: 0, L: [0.27, 0.2, 0.3], R: [-0.27, 0.2, 0.3], f: [0.24, 0.1, 0.66], g: [-0.24, 0.1, 0.66], pl: 0.4, pr: 0.4 }),
    piange0: g(id, id === 'lorenza' ? { y: 0.9, tx: 0.1, ty: 0, hx: 0.12, hy: 0, L: [0.09, 1.62, 0.36], R: [-0.09, 1.62, 0.36], f: [0.1, 0.077, 0.05], g: [-0.1, 0.077, -0.03] } : { y: 0.17, z: -0.05, tx: 0.1, ty: 0, hx: 0.12, hy: 0, L: [0.09, 0.9, 0.36], R: [-0.09, 0.9, 0.36], f: [0.24, 0.1, 0.66], g: [-0.24, 0.1, 0.66], pl: 0.4, pr: 0.4 }),
    piange1: g(id, id === 'lorenza' ? { y: 0.92, tx: -0.08, ty: 0, hx: -0.36, hy: 0, L: [0.36, 1.12, 0.2], R: [-0.36, 1.12, 0.2], f: [0.1, 0.077, 0.05], g: [-0.1, 0.077, -0.03] } : { y: 0.17, z: -0.05, tx: -0.06, ty: 0, hx: -0.36, hy: 0, L: [0.42, 0.46, 0.24], R: [-0.42, 0.46, 0.24], f: [0.24, 0.13, 0.66], g: [-0.24, 0.1, 0.66], pl: 0.4, pr: 0.4 }),
    mamma0: g(id, { y: 0.86, tx: 0.16, ty: 0.12, hx: -0.3, hy: 0, L: [0.34, 1.72, 0.3], R: [-0.34, 1.78, 0.26], f: [0.11, 0.24, 0.18], g: [-0.11, 0.077, -0.1], pl: 0.2 }),
    mamma1: g(id, { y: 0.86, tx: 0.16, ty: -0.12, hx: -0.3, hy: 0, L: [0.34, 1.78, 0.26], R: [-0.34, 1.72, 0.3], f: [0.11, 0.077, -0.1], g: [-0.11, 0.24, 0.18], pr: 0.2 }),
    ascende: g(id, { y: 0.96, z: 0, tx: -0.16, ty: 0, hx: -0.34, hy: 0, L: [0.6, 1.36, 0.06], R: [-0.6, 1.36, 0.06], f: [0.08, 0.17, 0.0], g: [-0.07, 0.24, -0.1], pl: 0.8, pr: 0.9 }),
    stretto: g(id, { y: 0.87, tx: -0.06, ty: 0, hx: -0.12, hy: 0, L: [0.2, 0.92, 0.06], R: [-0.2, 0.92, 0.06], f: [0.11, 0.077, 0.1], g: [-0.11, 0.077, -0.1] }),
    confuso: g(id, { y: 0.85, tx: 0.1, ty: 0, hx: 0.1, hy: 0, L: [0.34, 0.95, 0.14], R: [-0.34, 0.92, 0.14] }),
    vince: g(id, { y: 0.9, tx: -0.06, ty: 0.1, hx: -0.12, hy: 0.35, L: [0.3, 0.98, 0.06], R: [-0.24, 1.82, 0.16], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08], a: 0 })
  }; };
  const A = { genos: altre('genos'), herzeg: altre('herzeg'), johan: altre('johan'), cappels: altre('cappels'), ricky: altre('ricky'), emma: altre('emma') };
  A.etapo = altre('etapo'); A.etapo.salto = g('etapo', { y: 1.0, tx: -0.05, ty: -0.1, hx: -0.1, L: [0.46, 1.36, 0.1], R: [-0.46, 1.36, 0.1], f: [0.1, 0.24, 0.02], g: [-0.1, 0.36, -0.2], pl: 0.8, pr: 0.9 });
  A.etapo.giu = g('etapo', { y: 0.5, z: -0.04, bx: 0.1, tx: 0.42, ty: 0, hx: -0.36, hy: 0.1, L: [0.2, 0.86, 0.34], R: [-0.24, 0.8, 0.28], f: [0.2, 0.1, 0.3], g: [-0.2, 0.16, 0.16], pl: 0.5, pr: 0.5 });      // si siede a mezz'aria
  A.mubarak = altre('mubarak'); A.mubarak.vince = g('mubarak', { y: 0.93, z: 0, tx: -0.04, ty: 0, hx: 0.14, hy: 0.1, R: [-0.02, 1.2, 0.36], a: 176 * G, b: 0, L: [0.03, 1.3, 0.34], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.05] });
  A.arbi = altre('arbi'); A.kevin = altre('kevin'); A.victor = altre('victor'); A.edo = altre('edo');
  A.kevin.vince = g('kevin', { y: 0.95, z: 0, tx: -0.24, ty: 0, hx: -0.2, hy: 0, L: [0.24, 0.99, -0.03], R: [-0.24, 0.99, -0.03], f: [0.15, 0.077, 0.07], g: [-0.15, 0.077, -0.04] });
  A.edo.carica0 = g('edo', { y: 0.78, tx: 0.24, ty: -0.9, L: [-0.06, 1.02, 0.16], R: [-0.42, 0.98, -0.16], f: avanti.f, g: avanti.g });
  A.edo.lancia = g('edo', { y: 0.84, tx: 0.18, ty: 0.3, hx: -0.06, hy: -0.1, L: [0.16, 1.46, 0.56], R: [-0.14, 1.5, 0.58], f: avanti.f, g: avanti.g });
  A.edo.esulta = g('edo', { y: 0.92, tx: -0.1, ty: 0, hx: -0.18, hy: 0.2, L: [0.3, 1.0, 0.1], R: [-0.26, 1.84, 0.16], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08] });
  A.peter = altre('peter'); A.kiai = altre('kiai');
  // mae-geri: ginocchio alto col piede sotto, poi il bacino spinge e la gamba che regge resta quasi dritta
  A.kiai.carica = g('kiai', { y: 0.95, z: 0.03, bx: 0, tx: 0.04, ty: -0.25, hx: 0.05, hy: 0.25, L: [0.12, 1.34, 0.4], R: [-0.24, 1.12, 0.16], f: [0.07, 0.077, 0.0], g: [-0.09, 0.62, 0.24], pr: 0.35 });
  A.kiai.calcia = g('kiai', { y: 0.975, z: 0.06, bx: -0.2, tx: -0.12, ty: 0.12, hx: 0.24, hy: -0.05, L: [0.2, 1.26, 0.26], R: [-0.34, 1.06, 0.0], f: [0.07, 0.077, -0.02], g: [-0.05, 1.12, 0.9], pr: 1.15 });
  A.kiai.volante = g('kiai', { y: 0.95, bx: -0.24, tx: -0.02, ty: 0.15, hx: 0.24, hy: 0, L: [0.24, 1.26, 0.24], R: [-0.36, 1.1, -0.02], f: [0.1, 0.52, 0.12], g: [-0.05, 1.02, 0.9], pl: 0.5, pr: 1.1 });
  // ashi-barai: si abbassa sulla gamba davanti e l'altra spazza rasoterra, senza finire in ginocchio
  A.kiai.spazza0 = g('kiai', { y: 0.78, z: 0.08, tx: 0.12, ty: -0.7, hx: 0, hy: 0.6, L: [0.1, 1.24, 0.44], R: [-0.24, 1.0, 0.12], f: [0.1, 0.077, 0.16], g: [-0.24, 0.1, -0.36], pr: -0.35 });
  A.kiai.spazza1 = g('kiai', { y: 0.7, z: 0.0, bx: -0.14, tx: 0.02, ty: 0.45, hx: 0.12, hy: -0.35, L: [0.3, 1.02, 0.16], R: [-0.3, 0.98, 0.02], f: [0.1, 0.077, 0.02], g: [0.02, 0.13, 0.72], pr: 0.55 }); A.kiai.vince = g('kiai', { y: 0.92, z: 0, tx: 0, ty: 0, hx: 0, hy: 0, L: [0.12, 1.08, 0.24], R: [-0.12, 1.08, 0.24], f: [0.12, 0.077, 0.04], g: [-0.12, 0.077, 0] });
  A.lorenza = altre('lorenza'); A.lorenza.vince = g('lorenza', { y: 0.95, tx: -0.1, ty: 0, hx: -0.2, hy: 0.2, R: [-0.36, 1.84, 0.1], L: [0.36, 1.84, 0.1], f: [0.1, 0.12, 0.05], g: [-0.1, 0.12, -0.03], pl: -0.6, pr: -0.6 });
  A.arbi.vince = g('arbi', { y: 0.92, tx: -0.1, ty: 0.2, hx: -0.3, hy: 0.2, L: [0.3, 1.0, 0.0], R: [-0.3, 1.0, 0.0], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08] });
  A.arbi.carica = g('arbi', { y: 0.86, tx: -0.4, hx: -0.3, R: [-0.36, 1.05, -0.1], L: [0.36, 1.05, -0.1] });
  A.arbi.calcia = g('arbi', { y: 0.8, tx: 0.48, hx: 0.1, R: [-0.38, 0.98, -0.24], L: [0.38, 0.98, -0.24], f: avanti.f, g: avanti.g, pr: -0.5 });
  A.arbi.spazza0 = g('arbi', { y: 0.6, tx: 0.7, hx: 0.2, R: [-0.34, 0.8, 0.1], L: [0.34, 0.8, 0.1], pr: -0.4 });
  A.arbi.spazza1 = g('arbi', { y: 0.58, tx: 0.95, hx: 0.3, R: [-0.36, 0.75, 0.0], L: [0.36, 0.75, 0.0], pr: -0.4 });
  A.arbi.volante = g('arbi', { y: 0.92, tx: 0.5, hx: 0.2, R: [-0.42, 1.2, -0.2], L: [0.42, 1.2, -0.2], f: [0.12, 0.42, -0.1], g: [-0.12, 0.36, -0.3], pl: 0.4, pr: 0.5 });
  A.cappels.vince = g('cappels', { y: 0.9, tx: -0.06, ty: 0.1, hx: -0.12, hy: 0.3, L: [0.3, 0.98, 0.06], R: [-0.4, 1.42, 0.26], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08], a: 6 * G, b: -10 * G });
  A.patryk = altre('patryk');
  // Von si rimette il telescopio in spalla. Zio Mauro usa le pose comuni
  A.von = altre('von'); A.von.vince = g('von', { y: 0.9, tx: -0.08, ty: 0.15, hx: -0.12, hy: 0.35, L: [0.28, 0.98, 0.08], R: [-0.26, 1.34, 0.2], a: -42 * G, b: -4 * G, f: [0.15, 0.077, 0.1], g: [-0.14, 0.077, -0.08] });
  guardia.mauro = fai({ y: 0.88, tx: 0.02, ty: -0.1, hy: 0.1, L: [0.34, 1.02, 0.24], R: [-0.34, 1.0, 0.22], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.1] }); A.mauro = altre('mauro'); A.mauro.porge = g('mauro', { y: 0.86, tx: 0.16, ty: 0, hx: 0.05, hy: 0, L: [0.12, 1.16, 0.56], R: [-0.12, 1.16, 0.56] });
  A.patryk.vince = g('patryk', { a: 4 * G, b: 0, y: 0.9, tx: 0.06, ty: 0.1, hx: 0.16, hy: 0.35, L: [0.06, 1.04, 0.22], R: [-0.12, 1.86, 0.06], f: [0.09, 0.077, 0.05], g: [-0.09, 0.077, -0.03] });
  // un set di pose per ogni shot: sempre piu' sciolto
  const lar = { f: [0.17, 0.077, 0.24], g: [-0.19, 0.077, -0.2] };
  const brillo = [
    { guardia: guardia.patryk, vince: A.patryk.vince, colpi: C.patryk },
    { guardia: g('patryk', { y: 0.87, z: 0, tx: 0.05, ty: -0.4, hx: 0.03, L: [0.12, 1.32, 0.36], R: [-0.18, 1.16, 0.28], a: 46 * G, b: -4 * G, f: [0.13, 0.077, 0.22], g: [-0.14, 0.077, -0.2] }), vince: g('patryk', { y: 0.9, tx: -0.06, ty: 0.1, hx: -0.12, L: [0.3, 0.98, 0.06], R: [-0.24, 1.84, 0.14], f: [0.14, 0.077, 0.1], g: [-0.14, 0.077, -0.08] }), colpi: C.patryk },
    { guardia: g('patryk', Object.assign({ y: 0.85, z: 0, tx: -0.06, ty: -0.25, hx: -0.06, L: [0.3, 1.36, 0.34], R: [-0.34, 1.08, 0.22], a: 58 * G, b: -14 * G }, lar)) },
    { guardia: g('patryk', { y: 0.8, z: 0, tx: -0.16, ty: -0.1, hx: -0.14, L: [0.4, 1.5, 0.3], R: [-0.44, 1.22, 0.26], a: 50 * G, b: -30 * G, f: [0.22, 0.077, 0.24], g: [-0.24, 0.077, -0.18] }) }];
  // colpi da ubriaco con la bottiglia: sventola larga, rovescio, mazzata dall'alto
  const sventole = [
    [g('patryk', { y: 0.84, z: 0, R: [-0.52, 1.44, -0.16], a: 20 * G, b: -60 * G, L: [0.32, 1.3, 0.24], ty: -0.95, tx: -0.12 }), g('patryk', Object.assign({ R: [0.06, 1.38, 0.6], a: 88 * G, b: 26 * G, L: [0.46, 1.16, -0.1], ty: 0.7, tx: 0.24, hx: -0.1 }, avanti))],
    [g('patryk', { y: 0.84, z: 0, R: [0.16, 1.2, 0.26], a: 70 * G, b: 60 * G, L: [0.42, 1.2, 0.0], ty: 0.9, tx: 0.1 }), g('patryk', Object.assign({ R: [-0.28, 1.5, 0.58], a: 80 * G, b: -26 * G, L: [0.48, 1.3, 0.1], ty: -0.5, tx: 0.08, hx: -0.12 }, avanti))],
    [g('patryk', { y: 0.93, z: -0.06, R: [-0.4, 1.86, -0.02], a: -46 * G, b: -8 * G, L: [0.44, 1.4, 0.2], ty: -0.3, tx: -0.24, hx: -0.2, hy: 0 }), g('patryk', { y: 0.76, z: 0.02, R: [-0.06, 1.12, 0.6], a: 106 * G, b: 0, L: [0.46, 1.0, -0.2], ty: 0.35, tx: 0.2, hx: -0.12, hy: 0, f: avanti.f, g: avanti.g, pr: -0.5 })]];
  const festa = g('patryk', { y: 0.92, z: 0, tx: -0.16, ty: 0, hx: -0.28, hy: 0.1, L: [0.44, 1.82, 0.12], R: [-0.44, 1.82, 0.12], a: 6 * G, b: -14 * G, f: [0.2, 0.077, 0.08], g: [-0.2, 0.077, -0.06] });
  brillo[0].ritr = g('patryk', { y: 0.9, z: 0, tx: 0.08, ty: 0, hx: 0.1, hy: 0.14, R: [-0.14, 1.04, 0.24], a: 14 * G, b: -4 * G, L: [0.06, 1.0, 0.24], f: [0.09, 0.077, 0.04], g: [-0.09, 0.077, 0] });
  brillo[1].ritr = g('patryk', { y: 0.9, z: 0, tx: 0, ty: -0.1, hx: 0, hy: 0.12, R: [-0.32, 1.1, 0.24], a: 16 * G, b: -14 * G, L: [0.24, 0.98, 0.16], f: [0.12, 0.077, 0.1], g: [-0.12, 0.077, -0.08] });
  brillo[2].ritr = g('patryk', { y: 0.88, z: 0, tx: -0.06, ty: -0.2, hx: -0.02, hy: 0.2, R: [-0.4, 1.24, 0.24], a: 12 * G, b: -18 * G, L: [0.32, 1.2, 0.28], f: [0.16, 0.077, 0.1], g: [-0.16, 0.077, -0.08] });
  brillo[3].ritr = g('patryk', { y: 0.8, z: 0, tx: -0.1, ty: 0, hx: -0.04, hy: 0.05, R: [-0.46, 1.3, 0.24], a: 8 * G, b: -22 * G, L: [0.46, 1.02, 0.14], f: [0.2, 0.077, 0.1], g: [-0.2, 0.077, -0.08] });
  brillo[2].colpi = brillo[3].colpi = sventole; brillo[2].vince = brillo[3].vince = festa;
  A.emma.vince = g('emma', { y: 0.9, tx: -0.06, ty: 0.25, hx: 0.16, hy: 0.25, L: [0.17, 1.0, 0.1], R: [-0.04, 1.4, 0.34], f: [0.13, 0.077, 0.1], g: [-0.12, 0.077, -0.06] });
  A.johan.vince = g('johan', { y: 0.9, tx: -0.04, ty: 0.12, hx: -0.08, hy: 0.4, L: [0.31, 1.04, 0.07], R: [-0.31, 1.04, 0.07], f: [0.12, 0.077, 0.06], g: [-0.12, 0.077, -0.06] });
  const speciali = {
    // Mubarak: la mano che ipnotizza, il furto, le tasche, la canna, la furia, la trama nelle ombre, la spada piantata
    zizi0: g('mubarak', { y: 0.88, tx: 0.16, ty: 0.3, hx: 0.1, hy: -0.1, L: [0.06, 1.62, 0.56], R: [-0.34, 1.0, 0.04], a: 150 * G, b: -12 * G }),
    zizi1: g('mubarak', { y: 0.88, tx: 0.2, ty: 0.42, hx: 0.12, hy: -0.2, L: [-0.12, 1.5, 0.62], R: [-0.36, 1.02, 0.0], a: 152 * G, b: -14 * G }),
    strappaA: g('mubarak', { y: 0.86, tx: 0.24, ty: 0.35, hx: 0.04, hy: 0, L: [0.3, 1.1, 0.1], R: [-0.04, 1.36, 0.64], a: 30 * G, b: 0, f: avanti.f, g: avanti.g }),
    tieniA: g('mubarak', { y: 0.92, tx: -0.08, ty: -0.45, hx: 0.05, hy: 0.4, L: [0.3, 1.05, 0.16], R: [-0.3, 1.66, 0.06], a: -30 * G, b: -10 * G }),
    dallaA: g('mubarak', { y: 0.82, tx: 0.34, ty: 0.3, hx: -0.1, hy: 0, L: [0.36, 1.1, 0.0], R: [-0.05, 1.12, 0.56], a: 98 * G, b: 8 * G, f: avanti.f, g: avanti.g }),
    fruga0: g('mubarak', { y: 0.78, tx: 0.3, ty: 0.12, hx: 0.24, hy: 0, L: [0.2, 1.0, 0.56], R: [-0.2, 0.9, 0.5], a: 178 * G, b: 0, f: [0.15, 0.077, 0.2], g: [-0.16, 0.077, -0.26] }),
    fruga1: g('mubarak', { y: 0.76, tx: 0.36, ty: -0.12, hx: 0.3, hy: 0, L: [0.2, 0.88, 0.5], R: [-0.2, 1.06, 0.56], a: 178 * G, b: 0, f: [0.15, 0.077, 0.2], g: [-0.16, 0.077, -0.26] }),
    fuma0: g('mubarak', { y: 0.92, z: 0, tx: 0.06, ty: 0, hx: 0.22, hy: 0.1, L: [0.03, 1.5, 0.25], R: [-0.05, 1.54, 0.22], a: 0, b: 0, f: [0.14, 0.077, 0.1], g: [-0.14, 0.077, -0.08] }),
    fuma1: g('mubarak', { y: 0.95, z: 0, tx: -0.16, ty: 0, hx: -0.34, hy: 0.1, L: [0.36, 1.06, 0.16], R: [-0.2, 1.44, 0.26], a: 0, b: 0, f: [0.15, 0.077, 0.08], g: [-0.15, 0.077, -0.06] }),
    furiaM: g('mubarak', { y: 0.82, z: 0, tx: -0.14, ty: 0, hx: -0.3, hy: 0, L: [0.5, 1.12, 0.22], R: [-0.5, 1.16, 0.24], a: 40 * G, b: -40 * G, f: [0.24, 0.077, 0.16], g: [-0.24, 0.077, -0.16] }),
    trama0: g('mubarak', { y: 0.92, z: 0, tx: 0.12, ty: 0, hx: 0.1, hy: 0, R: [-0.02, 1.2, 0.36], a: 176 * G, b: 0, L: [0.03, 1.3, 0.34], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.05] }),
    trama1: g('mubarak', { y: 0.96, z: 0, tx: -0.14, ty: 0, hx: -0.08, hy: 0, L: [0.48, 1.74, 0.26], R: [-0.48, 1.74, 0.26], a: 0, b: 0, f: [0.18, 0.077, 0.12], g: [-0.18, 0.077, -0.1] }),
    trama2: g('mubarak', { y: 0.84, z: 0, tx: 0.24, ty: 0, hx: -0.04, hy: 0, L: [0.16, 1.26, 0.5], R: [-0.16, 1.26, 0.5], a: 0, b: 0, f: [0.18, 0.077, 0.18], g: [-0.18, 0.077, -0.18] }),
    affonda: g('mubarak', { y: 0.86, z: 0, tx: 0.16, ty: 0.25, hx: 0.24, hy: -0.1, L: [0.1, 1.0, 0.56], R: [-0.36, 1.08, 0.12], a: 176 * G, b: 0, f: [0.16, 0.077, 0.14], g: [-0.16, 0.077, -0.14] }),
    spallaM: g('mubarak', { y: 0.93, z: 0, tx: -0.06, ty: 0.1, hx: -0.02, hy: 0.2, L: [0.3, 0.98, 0.06], R: [-0.24, 1.2, 0.2], a: -48 * G, b: -4 * G, f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08] }),
    // Kevin: afferra, gira, calcione; la polvere dal cellulare; la tempesta; il gesto dell'ombrello
    // Etapo: le braccia al cielo per l'arma, il colpo dall'alto, il gesto che fa scendere la luce, il dito puntato dalle nuvole
    evocaE: g('etapo', { y: 0.97, tx: -0.16, ty: -0.2, hx: -0.34, hy: 0.1, R: [-0.24, 1.86, 0.1], L: [0.3, 1.74, 0.08], a: -8 * G, b: -4 * G, f: [0.1, 0.18, 0.02], g: [-0.1, 0.26, -0.16], pl: 0.8, pr: 0.9 }),
    caricaE: g('etapo', { y: 0.99, tx: -0.3, ty: -0.3, hx: -0.12, hy: 0.15, R: [-0.16, 1.72, -0.06], L: [0.1, 1.86, -0.1], a: -46 * G, b: 0, f: [0.11, 0.26, 0.2], g: [-0.11, 0.2, -0.24], pl: 0.7, pr: 0.9 }),
    calaE: g('etapo', { y: 0.84, tx: 0.46, ty: 0.05, hx: -0.12, hy: 0, R: [-0.1, 1.0, 0.46], L: [0.08, 0.98, 0.6], a: 108 * G, b: 0, f: [0.12, 0.14, 0.24], g: [-0.12, 0.24, -0.34], pl: 0.4, pr: 0.9 }),
    raccogliE: g('etapo', { y: 0.9, tx: 0.16, ty: 0, hx: 0.4, hy: 0, L: [0.16, 1.02, 0.3], R: [-0.16, 1.02, 0.3], f: [0.09, 0.17, 0.02], g: [-0.09, 0.22, -0.1], pl: 0.7, pr: 0.8 }),
    chiamaE: g('etapo', { y: 0.99, tx: -0.22, ty: -0.1, hx: -0.42, hy: 0, L: [0.4, 1.76, 0.1], R: [-0.4, 1.76, 0.1], f: [0.08, 0.18, 0], g: [-0.08, 0.28, -0.12], pl: 0.85, pr: 0.95 }),
    calaLuce: g('etapo', { y: 0.92, tx: 0.24, ty: 0.1, hx: -0.02, hy: 0.05, L: [0.3, 0.98, 0.44], R: [-0.2, 0.96, 0.5], f: [0.1, 0.2, 0.1], g: [-0.1, 0.24, -0.24], pl: 0.6, pr: 0.85 }),
    puntaE: g('etapo', { y: 0.95, tx: 0.18, ty: 0.25, hx: 0.22, hy: 0.1, R: [-0.14, 1.28, 0.62], L: [0.44, 1.1, 0.14] }),
    premeE: g('etapo', { y: 0.95, tx: 0.12, ty: 0.1, hx: 0.14, hy: 0, R: [-0.16, 0.98, 0.56], L: [0.3, 1.04, 0.42], f: [0.09, 0.17, 0.04], g: [-0.09, 0.22, -0.14], pl: 0.7, pr: 0.8 }),
    riceveE: g('etapo', { y: 0.98, tx: -0.12, ty: -0.25, hx: -0.3, hy: 0.15, R: [-0.4, 1.82, 0.24], L: [0.42, 1.0, 0.08], a: 0, b: -4 * G, f: [0.09, 0.18, 0.02], g: [-0.09, 0.26, -0.14], pl: 0.75, pr: 0.85 }),
    tieneE: g('etapo', { y: 0.96, tx: -0.08, ty: 0.05, hx: -0.06, hy: 0, R: [-0.46, 1.2, 0.22], L: [0.46, 1.16, 0.2], a: -2 * G, b: -6 * G, f: [0.09, 0.17, 0.02], g: [-0.08, 0.24, -0.1], pl: 0.75, pr: 0.85 }),
    benedice: g('etapo', { y: 0.95, tx: 0.06, ty: 0.15, hx: 0.16, hy: 0, R: [-0.12, 1.46, 0.6], L: [0.44, 1.16, 0.16], f: [0.09, 0.17, 0.02], g: [-0.09, 0.22, -0.1], pl: 0.7, pr: 0.8 }),
    // Victor: porge la scatola, si offende, chiede soldi, abbraccia e svuota le tasche, gira la slot
    porgeV0: g('victor', { y: 0.88, tx: -0.02, ty: -0.1, hx: 0.05, hy: 0.1, L: [0.2, 1.08, 0.3], R: [-0.36, 0.98, 0.0], a: 160 * G, b: -10 * G, f: [0.13, 0.077, 0.14], g: [-0.14, 0.077, -0.12] }),
    porgeV1: g('victor', { y: 0.88, tx: 0.14, ty: -0.25, hx: -0.1, hy: 0.25, L: [0.1, 1.2, 0.56], R: [-0.38, 0.98, -0.02], a: 160 * G, b: -10 * G, f: [0.13, 0.077, 0.26], g: [-0.14, 0.077, -0.2] }),
    offesoV: g('victor', { y: 0.92, bx: -0.05, tx: -0.2, ty: 0.05, hx: -0.12, hy: 0.35, L: [0.46, 1.36, 0.16], R: [-0.44, 1.3, 0.06], a: 30 * G, b: -30 * G, f: [0.14, 0.077, 0.12], g: [-0.15, 0.077, -0.12] }),
    chiedeV0: g('victor', { y: 0.86, tx: 0.16, ty: -0.2, hx: 0.0, hy: 0.2, L: [0.14, 1.14, 0.48], R: [-0.36, 1.0, 0.06], a: 150 * G, b: -10 * G }),
    chiedeV1: g('victor', { y: 0.87, tx: 0.12, ty: -0.3, hx: -0.08, hy: 0.3, tz: 0.06, L: [0.12, 1.24, 0.52], R: [-0.36, 1.0, 0.06], a: 150 * G, b: -10 * G }),
    correV: g('victor', { y: 0.82, tx: 0.34, ty: -0.3, hx: -0.16, L: [0.06, 1.42, 0.62], R: [-0.4, 1.06, -0.06], a: 140 * G, b: -14 * G, f: avanti.f, g: avanti.g }),
    svuotaV0: g('victor', { y: 0.86, tx: 0.24, ty: 0.15, hx: 0.12, hy: 0.35, L: [0.18, 1.5, 0.56], R: [-0.14, 0.98, 0.5], a: 0, b: 0, f: [0.13, 0.077, 0.18], g: [-0.14, 0.077, -0.18] }),
    svuotaV1: g('victor', { y: 0.86, tx: 0.16, ty: -0.2, hx: 0.24, hy: 0.0, L: [0.18, 1.5, 0.54], R: [-0.26, 1.02, 0.2], a: 0, b: 0, f: [0.13, 0.077, 0.18], g: [-0.14, 0.077, -0.18] }),
    levaV0: g('victor', { y: 0.92, z: 0, tx: -0.12, ty: 0, hx: -0.4, hy: 0.05, L: [0.34, 1.86, 0.18], R: [-0.36, 1.06, 0.2], a: 40 * G, b: -14 * G, f: [0.14, 0.077, 0.1], g: [-0.14, 0.077, -0.08] }),
    levaV1: g('victor', { y: 0.84, z: 0, tx: 0.08, ty: 0, hx: -0.42, hy: 0.05, L: [0.32, 1.18, 0.34], R: [-0.36, 1.06, 0.2], a: 40 * G, b: -14 * G, f: [0.14, 0.077, 0.12], g: [-0.14, 0.077, -0.1] }),
    speraV: g('victor', { y: 0.86, z: 0, tx: -0.04, ty: 0, hx: -0.42, hy: 0, L: [0.12, 1.4, 0.34], R: [-0.3, 1.1, 0.24], a: 30 * G, b: -10 * G, f: [0.13, 0.077, 0.1], g: [-0.13, 0.077, -0.08] }),
    vintoV: g('victor', { y: 0.95, z: 0, tx: -0.2, ty: 0, hx: -0.3, hy: 0, L: [0.42, 1.82, 0.1], R: [-0.42, 1.78, 0.1], a: 0, b: -20 * G, f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.06] }),
    persoV: g('victor', { y: 0.82, z: 0, tx: 0.34, ty: 0, hx: 0.42, hy: 0, L: [0.12, 1.58, 0.3], R: [-0.3, 0.98, 0.2], a: 150 * G, b: -10 * G, f: [0.13, 0.077, 0.1], g: [-0.13, 0.077, -0.08] }),
    scriveV0: g('victor', { y: 0.92, z: 0, tx: 0.1, ty: 0, hx: 0.42, hy: 0.05, L: [0.1, 1.18, 0.36], R: [-0.05, 1.3, 0.38], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    scriveV1: g('victor', { y: 0.92, z: 0, tx: 0.1, ty: 0, hx: 0.42, hy: 0.0, L: [0.1, 1.18, 0.36], R: [0.05, 1.24, 0.38], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    chinoV: g('victor', { y: 0.5, z: -0.06, tx: 0.62, ty: 0, hx: -0.1, hy: 0, L: [0.26, 0.62, 0.26], R: [-0.03, 0.5, 0.6], f: [0.17, 0.077, 0.2], g: [-0.18, 0.15, -0.24], pr: -0.8 }),
    zittoV: g('victor', { y: 0.92, z: 0, tx: 0.08, ty: 0.1, hx: 0.04, hy: 0.05, L: [0.32, 1.04, 0.14], R: [-0.015, 1.425, 0.27], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    puntaV0: g('victor', { y: 0.92, z: 0, tx: 0.2, ty: 0.1, hx: 0.0, hy: 0.1, L: [0.22, 1.32, 0.34], R: [-0.24, 1.38, 0.3], f: [0.1, 0.42, 0.3], g: [-0.09, 0.15, -0.02], pl: -0.5, pr: -0.95 }),
    puntaV1: g('victor', { y: 0.92, z: 0, tx: 0.2, ty: -0.1, hx: 0.0, hy: -0.1, L: [0.24, 1.38, 0.3], R: [-0.22, 1.32, 0.34], f: [0.09, 0.15, -0.02], g: [-0.1, 0.42, 0.3], pl: -0.95, pr: -0.5 }),
    acciuffa: g('kevin', { y: 0.82, tx: 0.32, ty: -0.35, hx: -0.1, L: [0.04, 1.42, 0.64], R: [-0.36, 1.02, -0.12], a: 146 * G, b: -14 * G, f: avanti.f, g: avanti.g }),
    girala: g('kevin', { y: 0.86, tx: 0.1, ty: 0.25, L: [0.2, 1.42, 0.52], R: [-0.4, 1.06, -0.04], a: 130 * G, b: -20 * G, f: [0.13, 0.077, 0.2], g: [-0.14, 0.077, -0.3] }),
    pedata0: g('kevin', { y: 0.87, bx: -0.08, tx: -0.06, ty: -0.1, hx: 0.12, L: [0.34, 1.34, 0.24], R: [-0.42, 1.16, 0.0], a: 60 * G, b: -40 * G, f: [0.1, 0.077, 0.02], g: [-0.1, 0.6, -0.34], pr: -0.9 }),
    pedata1: g('kevin', { y: 0.9, z: 0.02, bx: -0.3, tx: -0.2, ty: 0.15, hx: 0.24, L: [0.46, 1.26, 0.02], R: [-0.5, 1.2, -0.06], a: 70 * G, b: -50 * G, f: [0.1, 0.077, -0.02], g: [-0.04, 0.95, 0.84], pr: 0.9 }),
    polvere0: g('kevin', { y: 0.88, z: 0, tx: 0.18, ty: 0, hx: 0.42, hy: 0, L: [0.03, 1.27, 0.36], R: [-0.12, 1.3, 0.34], f: [0.14, 0.077, 0.1], g: [-0.14, 0.077, -0.08] }),
    polvere1: g('kevin', { y: 0.85, z: -0.03, tx: 0.36, ty: 0, hx: 0.62, hy: 0, L: [0.03, 1.33, 0.4], R: [-0.07, 1.52, 0.34], f: [0.14, 0.077, 0.12], g: [-0.14, 0.077, -0.1] }),
    polvere2: g('kevin', { y: 0.93, z: 0, tx: -0.14, ty: 0, hx: -0.5, hy: 0, L: [0.46, 1.16, 0.14], R: [-0.46, 1.16, 0.14], f: [0.18, 0.077, 0.12], g: [-0.18, 0.077, -0.1] }),
    fischiaK: g('kevin', { y: 0.92, tx: -0.08, ty: 0.1, hx: -0.15, L: [0.08, 1.52, 0.22], R: [-0.3, 1.02, 0.14], a: 150 * G }),
    vento0: g('kevin', { y: 0.76, tx: 0.24, ty: -1.0, hx: 0, hy: 0.6, L: [0.0, 1.06, 0.2], R: [-0.46, 1.0, -0.22], a: 128 * G, b: -30 * G, f: avanti.f, g: avanti.g }),
    vento1: g('kevin', { y: 0.86, tx: 0.14, ty: 0.35, hx: -0.12, hy: -0.1, L: [0.26, 1.5, 0.46], R: [-0.06, 1.5, 0.54], a: 52 * G, b: 6 * G, f: avanti.f, g: avanti.g }),
    batti: g('kevin', { y: 0.92, tx: -0.06, ty: 0.3, hx: -0.1, hy: 0.7, L: [0.36, 1.78, -0.04], R: [-0.26, 1.04, 0.22], a: 40 * G, b: -8 * G, f: [0.14, 0.077, 0.12], g: [-0.14, 0.077, -0.1] }),
    // Peter: pistola, bomboletta e accendino, fucile, seta
    tiroPeter: g('peter', { y: 0.88, tx: 0.04, ty: -0.05, hx: 0, hy: 0, R: [-0.03, 1.5, 0.6], a: 0, b: 0, L: [0.24, 1.08, 0.08], f: [0.12, 0.077, 0.26], g: [-0.14, 0.077, -0.26] }),
    fruga: g('peter', { y: 0.86, tx: 0.2, ty: 0.35, hx: 0.42, hy: 0.25, R: [0.1, 1.02, 0.24], a: 0, b: 0, L: [0.27, 1.06, 0.18], f: [0.12, 0.077, 0.18], g: [-0.13, 0.077, -0.14] }),
    spruzza: g('peter', { y: 0.8, tx: 0.1, ty: 0.1, hx: 0.06, hy: -0.1, R: [-0.09, 1.36, 0.42], a: 0, b: 0, L: [0.0, 1.34, 0.58], f: [0.14, 0.077, 0.32], g: [-0.15, 0.077, -0.3] }),
    imbraccia: g('peter', { y: 0.8, tx: 0.14, ty: -0.3, hx: 0.04, hy: 0.28, R: [-0.14, 1.27, 0.24], a: 0, b: 0, L: [-0.05, 1.28, 0.52], f: [0.15, 0.077, 0.34], g: [-0.16, 0.077, -0.32] }),
    disfa: g('peter', { y: 0.9, tx: -0.14, ty: 0, hx: -0.3, hy: 0, R: [-0.42, 1.2, 0.12], a: 0, b: 0, L: [0.42, 1.2, 0.12], f: [0.15, 0.077, 0.14], g: [-0.15, 0.077, -0.12] }),
    lanciaRete: g('peter', { y: 0.82, tx: 0.2, ty: 0, hx: 0.04, hy: 0, R: [-0.1, 1.4, 0.62], a: 0, b: 0, L: [0.1, 1.4, 0.62], f: [0.14, 0.077, 0.32], g: [-0.15, 0.077, -0.3] }),
    tiraRete: g('peter', { y: 0.76, tx: -0.2, ty: -0.2, hx: 0, hy: 0.1, R: [-0.24, 1.12, 0.06], a: 0, b: 0, L: [0.2, 1.2, 0.16], f: [0.14, 0.077, 0.36], g: [-0.15, 0.077, -0.24] }),
    frusta1: g('peter', { y: 0.84, tx: 0.16, ty: 0.55, hx: 0, hy: -0.35, R: [0.06, 1.2, 0.6], a: 0, b: 0, L: [0.32, 1.6, -0.06], f: [0.14, 0.077, 0.3], g: [-0.15, 0.077, -0.28] }),
    frusta2: g('peter', { y: 0.84, tx: 0.16, ty: -0.55, hx: 0, hy: 0.35, R: [-0.34, 1.66, -0.06], a: 0, b: 0, L: [-0.04, 1.2, 0.6], f: [0.14, 0.077, 0.3], g: [-0.15, 0.077, -0.28] }),
    // Kiai: rappa col microfono, fa girare le palline, le lancia, e la festa
    // Smutandata: lo gira, gli afferra l'elastico, tira tre volte, glielo cala in testa, si pulisce le mani, parla, saluta
    gira0: g('kiai', { y: 0.87, tx: 0.1, ty: -0.35, hx: 0.05, hy: 0.25, L: [0.12, 1.36, 0.46], R: [-0.2, 1.3, 0.3], f: [0.13, 0.077, 0.2], g: [-0.14, 0.077, -0.16] }),
    gira1: g('kiai', { y: 0.86, tx: 0.14, ty: 0.4, hx: 0.05, hy: -0.25, L: [0.34, 1.3, 0.28], R: [-0.02, 1.38, 0.48], f: [0.13, 0.077, 0.2], g: [-0.14, 0.077, -0.16] }),
    prende: g('kiai', { y: 0.78, z: -0.02, tx: 0.42, ty: 0, hx: 0.1, hy: 0, L: [0.1, 0.99, 0.46], R: [-0.1, 0.99, 0.46], f: [0.15, 0.077, 0.16], g: [-0.15, 0.077, -0.2] }),
    tiraM0: g('kiai', { y: 0.84, z: -0.02, tx: 0.12, ty: 0, hx: -0.02, hy: 0, L: [0.11, 1.18, 0.3], R: [-0.11, 1.18, 0.3], f: [0.17, 0.077, 0.18], g: [-0.17, 0.077, -0.16] }),
    tiraM1: g('kiai', { y: 0.87, z: -0.03, tx: 0.0, ty: 0, hx: -0.12, hy: 0, L: [0.12, 1.4, 0.24], R: [-0.12, 1.4, 0.24], f: [0.17, 0.077, 0.18], g: [-0.17, 0.077, -0.16] }),
    tiraM2: g('kiai', { y: 0.92, z: -0.03, tx: -0.1, ty: 0, hx: -0.24, hy: 0, L: [0.13, 1.66, 0.24], R: [-0.13, 1.66, 0.24], f: [0.17, 0.09, 0.18], g: [-0.17, 0.09, -0.14], pl: -0.2, pr: -0.2 }),
    sopra: g('kiai', { y: 0.95, z: 0.03, tx: 0.08, ty: 0, hx: -0.26, hy: 0, L: [0.13, 1.92, 0.44], R: [-0.13, 1.92, 0.44], f: [0.12, 0.12, 0.12], g: [-0.12, 0.12, -0.08], pl: -0.5, pr: -0.5 }),
    calza: g('kiai', { y: 0.93, z: 0.06, tx: 0.2, ty: 0, hx: -0.12, hy: 0, L: [0.16, 1.68, 0.56], R: [-0.16, 1.68, 0.56], f: [0.12, 0.11, 0.14], g: [-0.12, 0.11, -0.1], pl: -0.4, pr: -0.4 }),
    largo0: g('kiai', { y: 0.93, z: 0.0, tx: 0.04, ty: 0, hx: -0.2, hy: 0, L: [0.14, 1.88, 0.4], R: [-0.14, 1.88, 0.4], f: [0.13, 0.09, 0.12], g: [-0.13, 0.09, -0.1], pl: -0.2, pr: -0.2 }),
    largo1: g('kiai', { y: 0.95, z: 0.0, tx: 0.0, ty: 0, hx: -0.24, hy: 0, L: [0.3, 1.9, 0.36], R: [-0.3, 1.9, 0.36], f: [0.13, 0.09, 0.12], g: [-0.13, 0.09, -0.1], pl: -0.2, pr: -0.2 }),
    tascaM: g('kiai', { y: 0.86, tx: 0.08, ty: -0.2, hx: 0.12, hy: 0.2, L: [0.2, 1.1, 0.2], R: [-0.2, 0.98, -0.16], f: [0.13, 0.077, 0.14], g: [-0.14, 0.077, -0.12] }),
    mani0: g('kiai', { y: 0.9, tx: 0.02, ty: 0, hx: 0.16, hy: 0, L: [0.05, 1.3, 0.36], R: [-0.05, 1.2, 0.35], f: [0.14, 0.077, 0.08], g: [-0.14, 0.077, -0.06] }),
    mani1: g('kiai', { y: 0.9, tx: 0.02, ty: 0, hx: 0.16, hy: 0, L: [0.05, 1.2, 0.35], R: [-0.05, 1.3, 0.36], f: [0.14, 0.077, 0.08], g: [-0.14, 0.077, -0.06] }),
    parlaK: g('kiai', { y: 0.92, tx: -0.05, ty: 0.12, tz: 0.05, hx: -0.02, hy: 0.25, hz: 0, L: [0.25, 1.0, 0.05], R: [-0.2, 1.36, 0.36], f: [0.15, 0.077, 0.08], g: [-0.14, 0.077, -0.06] }),
    fieroK: g('kiai', { y: 0.93, tx: -0.08, ty: 0, hx: -0.08, hy: 0.1, L: [0.25, 1.0, 0.03], R: [-0.25, 1.0, 0.03], f: [0.16, 0.077, 0.05], g: [-0.16, 0.077, -0.03] }),
    inchinoK: g('kiai', { y: 0.95, z: -0.06, bx: -0.05, tx: 0.72, ty: 0, hx: 0.22, hy: 0, L: [0.17, 0.9, 0.26], R: [-0.17, 0.9, 0.26], f: [0.08, 0.077, 0.02], g: [-0.08, 0.077, 0.02] }),
    rima0: g('kiai', { y: 0.86, tx: 0.08, ty: 0.1, hx: 0.02, hy: 0, R: [-0.05, 1.41, 0.25], a: -18 * G, b: 12 * G, L: [0.32, 1.36, 0.42], f: [0.14, 0.077, 0.2], g: [-0.15, 0.077, -0.16] }),
    rima1: g('kiai', { y: 0.82, tx: 0.2, ty: 0.25, hx: -0.06, hy: -0.1, R: [-0.05, 1.37, 0.28], a: -18 * G, b: 12 * G, L: [0.18, 1.12, 0.56], f: [0.14, 0.077, 0.24], g: [-0.15, 0.077, -0.18] }),
    gioca0: g('kiai', { y: 0.86, tx: 0, ty: 0, hx: -0.22, hy: 0, R: [-0.2, 1.12, 0.34], L: [0.2, 1.02, 0.34], f: [0.13, 0.077, 0.14], g: [-0.14, 0.077, -0.12] }),
    gioca1: g('kiai', { y: 0.86, tx: 0, ty: 0, hx: -0.22, hy: 0, R: [-0.2, 1.02, 0.34], L: [0.2, 1.12, 0.34], f: [0.13, 0.077, 0.14], g: [-0.14, 0.077, -0.12] }),
    getta0: g('kiai', { y: 0.84, tx: -0.08, ty: -0.6, hy: 0.4, R: [-0.34, 1.56, 0.0], L: [0.12, 1.3, 0.46], f: [0.13, 0.077, 0.2], g: [-0.15, 0.077, -0.24] }),
    getta1: g('kiai', { y: 0.82, tx: 0.26, ty: 0.5, hy: -0.3, R: [-0.04, 1.34, 0.6], L: [0.26, 1.06, 0.06], f: [0.13, 0.077, 0.3], g: [-0.15, 0.077, -0.26] }),
    festa2: g('kiai', { y: 0.88, tx: 0.08, ty: 0, hx: 0.3, hy: -0.2, R: [-0.24, 0.94, 0.08], L: [0.24, 1.02, 0.04], f: [0.12, 0.077, 0.1], g: [-0.12, 0.077, -0.06] }),
    festa3: g('kiai', { y: 0.9, tx: -0.16, ty: 0, hx: -0.36, hy: 0, R: [-0.02, 1.51, 0.2], L: [0.26, 1.02, 0.0], f: [0.12, 0.077, 0.1], g: [-0.12, 0.077, -0.06] }),
    festa4: g('kiai', { y: 0.94, tx: -0.12, ty: 0, hx: -0.25, hy: 0, R: [-0.4, 1.78, 0.14], L: [0.4, 1.78, 0.14], f: [0.18, 0.12, 0.06], g: [-0.18, 0.12, -0.04], pl: -0.4, pr: -0.4 }),
    // Lorenza: si strofina gli occhi, spara le lacrime, prepara la festa, urla
    piange0: g('lorenza', { y: 0.86, tx: 0.14, ty: 0, hx: 0.25, hy: 0, R: [-0.06, 1.55, 0.2], L: [0.06, 1.55, 0.2], f: [0.07, 0.077, 0.06], g: [-0.07, 0.077, -0.04] }),
    piange1: g('lorenza', { y: 0.84, tx: 0.3, ty: 0, hx: -0.28, hy: 0, R: [-0.34, 1.0, -0.2], L: [0.34, 1.0, -0.2], f: [0.11, 0.077, 0.14], g: [-0.11, 0.077, -0.18] }),
    festa0: g('lorenza', { y: 0.8, tx: 0.2, ty: 0, hx: -0.15, hy: 0.1, R: [-0.05, 1.12, 0.3], L: [0.05, 1.12, 0.3], f: [0.09, 0.077, 0.06], g: [-0.09, 0.077, -0.04] }),
    festa1: g('lorenza', { y: 0.95, tx: -0.14, ty: 0, hx: -0.4, hy: 0, R: [-0.5, 1.78, 0.1], L: [0.5, 1.78, 0.1], f: [0.13, 0.12, 0.05], g: [-0.13, 0.12, -0.03], pl: -0.6, pr: -0.6 }),
    urla0: g('lorenza', { y: 0.92, tx: -0.28, ty: 0, hx: -0.35, hy: 0, R: [-0.26, 1.2, 0.0], L: [0.26, 1.2, 0.0], f: [0.12, 0.077, 0.1], g: [-0.12, 0.077, -0.1] }),
    urla1: g('lorenza', { y: 0.82, tx: 0.38, ty: 0, hx: -0.4, hy: 0, R: [-0.36, 0.96, -0.32], L: [0.36, 0.96, -0.32], f: [0.13, 0.077, 0.24], g: [-0.13, 0.077, -0.24] }),
    urla2: g('lorenza', { y: 0.84, tx: 0.44, ty: 0.12, hx: -0.44, hy: 0.1, R: [-0.4, 1.1, -0.26], L: [0.38, 1.14, -0.24], f: [0.13, 0.077, 0.24], g: [-0.13, 0.077, -0.24] }),
    // l'ombrello gira di fianco al corpo, verso chi guarda: non lo attraversa mai
    lancetta: g('genos', { y: 0.84, ty: 0.25, tx: 0.06, hx: 0.02, hy: -0.1, R: [-0.5, 1.26, 0.26], L: [0.34, 1.08, -0.05], f: [0.15, 0.077, 0.34], g: [-0.16, 0.077, -0.28] }),
    // in sella: mani sulle manopole, piedi sui pedali
    // --- Umiliazione Letale ---
    ammira: g('ricky', { y: 0.93, z: 0, tx: -0.08, ty: -0.1, hx: -0.12, hy: 0.1, R: [-0.33, 0.94, 0.12], a: 168 * G, b: -4 * G, L: [0.05, 1.47, 0.24], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08] }),
    disperato: g('ricky', { y: 0.9, z: 0, tx: 0.16, ty: 0, hx: 0.4, hy: 0, R: [-0.36, 0.9, 0.1], a: 168 * G, b: -6 * G, L: [0.03, 1.6, 0.25], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08] }),
    acconcia0: g('emma', { y: 0.88, z: 0, tx: 0.12, ty: 0.3, hx: -0.05, hy: -0.2, R: [-0.02, 1.62, 0.52], L: [0.22, 1.34, 0.4], f: [0.13, 0.077, 0.16], g: [-0.14, 0.077, -0.12] }),
    acconcia1: g('emma', { y: 0.88, z: 0, tx: 0.12, ty: -0.3, hx: -0.05, hy: 0.2, R: [-0.22, 1.34, 0.4], L: [0.02, 1.62, 0.52], f: [0.13, 0.077, 0.16], g: [-0.14, 0.077, -0.12] }),
    pedataU0: g('emma', { y: 0.86, z: 0, bx: 0.08, tx: 0.1, ty: -0.3, hx: 0.02, hy: 0.1, L: [0.3, 1.24, 0.34], R: [-0.34, 1.1, 0.04], f: [0.09, 0.077, 0.08], g: [-0.12, 0.34, -0.42], pr: -0.7 }),
    pedataU1: g('emma', { y: 0.93, z: 0, bx: -0.24, tx: -0.2, ty: 0.25, hx: 0.24, hy: -0.05, L: [0.42, 1.14, -0.04], R: [-0.44, 1.2, 0.02], f: [0.08, 0.077, 0.02], g: [0.0, 0.94, 0.6], pr: 0.8 }),
    ecco: g('emma', { y: 0.94, z: 0, tx: -0.12, ty: 0, hx: -0.12, hy: 0, R: [-0.5, 1.5, 0.2], L: [0.5, 1.5, 0.2], f: [0.12, 0.077, 0.08], g: [-0.12, 0.077, -0.06] }),
    soffiaU: g('emma', { y: 0.92, z: 0, bx: 0.03, tx: -0.02, tz: 0.06, ty: 0.15, hx: 0.12, hy: 0, R: [-0.27, 0.96, 0.02], L: [0.05, 1.42, 0.34], f: [0.1, 0.077, 0.12], g: [-0.13, 0.077, -0.06] }),
    mangia0: g('arbi', { y: 0.88, tx: -0.32, ty: 0, hx: -0.25, hy: 0, R: [-0.36, 1.0, -0.14], L: [0.36, 1.0, -0.14] }),
    mangia1: g('arbi', { y: 0.82, tx: 0.42, ty: 0, hx: -0.12, hy: 0, R: [-0.4, 0.98, -0.2], L: [0.4, 0.98, -0.2] }),
    sazio: g('arbi', { y: 0.9, tx: -0.2, ty: 0, hx: 0.05, hy: 0, R: [-0.16, 1.1, 0.36], L: [0.16, 1.02, 0.36], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.06] }),
    ruttoA: g('arbi', { y: 0.9, tx: -0.3, ty: 0, hx: -0.5, hy: 0, R: [-0.4, 1.0, 0.0], L: [0.4, 1.0, 0.0], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.06] }),
    tacco: g('lorenza', { y: 0.86, z: 0, tx: -0.05, ty: 0, hx: 0.35, hy: 0, R: [-0.42, 1.34, 0.02], L: [0.42, 1.34, 0.02], f: [0.07, 0.077, 0.02], g: [-0.07, 0.077, 0.0], pl: 0.3, pr: 0.3 }),
    raccolta: g('lorenza', { y: 0.84, z: 0, tx: 0.1, ty: 0, hx: 0.25, hy: 0, R: [-0.44, 1.5, 0.02], L: [0.44, 1.5, 0.02], f: [0.09, 0.42, 0.14], g: [-0.09, 0.42, 0.12], pl: 0.2, pr: 0.2 }),
    altezzosa: g('lorenza', { y: 0.93, z: 0, tx: -0.1, ty: 0, hx: 0.42, hy: 0, R: [-0.25, 0.98, 0.0], L: [0.25, 0.98, 0.0], f: [0.1, 0.077, 0.06], g: [-0.1, 0.077, -0.04] }),
    patta: g('lorenza', { y: 0.88, z: 0, tx: 0.36, ty: 0, hx: 0.15, hy: 0, R: [-0.05, 1.02, 0.56], L: [0.25, 0.96, 0.04], f: [0.1, 0.077, 0.14], g: [-0.1, 0.077, -0.08] }),
    fotografa: g('peter', { y: 0.86, z: 0, tx: 0.08, ty: 0, hx: 0.08, hy: 0, R: [-0.09, 1.5, 0.46], L: [0.09, 1.5, 0.46], f: [0.15, 0.077, 0.16], g: [-0.15, 0.077, -0.14] }),
    strappa0: g('kevin', { y: 0.86, z: 0, tx: 0.24, ty: 0, hx: 0, hy: 0, R: [-0.1, 1.2, 0.6], L: [0.12, 1.36, 0.58], f: [0.14, 0.077, 0.28], g: [-0.15, 0.077, -0.22] }),
    strappa1: g('kevin', { y: 0.88, z: 0, tx: -0.16, ty: -0.4, hx: 0, hy: 0.35, R: [-0.38, 1.16, 0.12], L: [0.32, 1.3, 0.3], f: [0.14, 0.077, 0.28], g: [-0.15, 0.077, -0.22] }),
    lega0: g('kevin', { y: 0.88, z: 0, tx: 0.12, ty: 0.3, hx: 0, hy: -0.2, R: [0.12, 1.24, 0.5], L: [0.38, 1.1, 0.36], f: [0.14, 0.077, 0.2], g: [-0.15, 0.077, -0.16] }),
    lega1: g('kevin', { y: 0.88, z: 0, tx: 0.12, ty: -0.3, hx: 0, hy: 0.2, R: [-0.38, 1.1, 0.36], L: [-0.12, 1.24, 0.5], f: [0.14, 0.077, 0.2], g: [-0.15, 0.077, -0.16] }),
    pulisceM: g('kevin', { y: 0.93, z: 0, tx: -0.06, ty: 0, hx: -0.1, hy: 0, R: [-0.05, 1.24, 0.4], L: [0.05, 1.26, 0.4], f: [0.15, 0.077, 0.06], g: [-0.15, 0.077, -0.04] }),
    sbircia: g('genos', { y: 0.76, z: 0.02, tx: 0.62, ty: 0, hx: 0.05, hy: 0, L: [0.2, 0.62, 0.3], R: [-0.2, 0.62, 0.3], f: [0.15, 0.077, 0.08], g: [-0.15, 0.077, -0.06] }),
    puzza: g('genos', { y: 0.86, z: -0.05, tx: -0.1, ty: -0.25, hx: 0.12, hy: 0.2, L: [0.16, 1.24, 0.6], R: [-0.015, 1.535, 0.115], f: [0.13, 0.077, 0.12], g: [-0.13, 0.077, -0.14] }),
    tappa: g('genos', { y: 0.86, z: -0.04, tx: -0.16, ty: 0.1, hx: -0.02, hy: 0.25, L: [0.24, 1.6, 0.02], R: [-0.24, 1.6, 0.02], f: [0.13, 0.077, 0.1], g: [-0.13, 0.077, -0.12] }),
    pipi0: g('genos', { y: 0.9, z: 0, tx: 0.1, ty: 0, hx: 0.5, hy: 0, L: [0.07, 0.9, 0.19], R: [-0.07, 0.9, 0.19], f: [0.2, 0.077, 0.05], g: [-0.2, 0.077, -0.03] }),
    pipi1: g('genos', { y: 0.895, z: 0.03, tx: -0.17, ty: 0, hx: -0.3, hy: 0, L: [0.07, 0.88, 0.22], R: [-0.07, 0.88, 0.22], f: [0.21, 0.077, 0.05], g: [-0.21, 0.077, -0.03] }),
    dirige0: g('johan', { y: 0.92, z: 0, tx: -0.05, ty: 0, hx: -0.15, hy: 0, L: [0.4, 1.62, 0.3], R: [-0.4, 1.62, 0.3], f: [0.15, 0.077, 0.1], g: [-0.15, 0.077, -0.08] }),
    dirige1: g('johan', { y: 0.86, z: 0, tx: 0.16, ty: 0, hx: 0.05, hy: 0, L: [0.3, 1.2, 0.46], R: [-0.3, 1.2, 0.46], f: [0.15, 0.077, 0.16], g: [-0.15, 0.077, -0.12] }),
    mart0: g('johan', { y: 0.92, z: 0, tx: -0.06, ty: 0, hx: -0.2, hy: 0, L: [0.07, 1.24, 0.42], R: [-0.07, 1.1, 0.42], f: [0.16, 0.077, 0.12], g: [-0.16, 0.077, -0.1] }),
    mart1: g('johan', { y: 0.93, z: -0.04, tx: -0.28, ty: 0, hx: 0.05, hy: 0, L: [0.07, 1.84, 0.12], R: [-0.07, 1.78, 0.06], f: [0.16, 0.077, 0.26], g: [-0.16, 0.077, -0.24] }),
    mart2: g('johan', { y: 0.66, z: 0.04, tx: 0.72, ty: 0, hx: -0.4, hy: 0, L: [0.07, 0.72, 0.62], R: [-0.07, 0.68, 0.52], f: [0.18, 0.077, 0.34], g: [-0.18, 0.12, -0.34], pr: -0.6 }),
    rideJ: g('johan', { y: 0.92, z: 0, tx: -0.2, ty: 0.1, hx: -0.34, hy: 0.1, L: [0.25, 1.0, 0.04], R: [-0.25, 1.0, 0.04], f: [0.16, 0.077, 0.08], g: [-0.16, 0.077, -0.06] }),
    copreL: g('johan', { y: 0.9, z: 0, tx: 0.02, ty: 0.1, hx: 0.12, hy: -0.2, L: [0.24, 1.1, 0.2], R: [-0.2, 1.36, 0.46], f: [0.15, 0.077, 0.14], g: [-0.15, 0.077, -0.12] }),
    puntaL: g('johan', { y: 0.86, z: 0.02, tx: 0.03, ty: 0.75, hx: 0, hy: -0.62, L: [0.16, 1.18, 0.22], R: [-0.02, 1.36, 0.92], f: [0.14, 0.077, 0.3], g: [-0.16, 0.077, -0.28] }),
    fuocoL: g('johan', { y: 0.84, z: 0, tx: 0.12, ty: -0.55, hx: 0, hy: 0.4, L: [0.05, 1.42, 0.62], R: [-0.34, 1.02, -0.06], f: [0.14, 0.077, 0.3], g: [-0.15, 0.077, -0.28] }),
    spolvera: g('johan', { y: 0.93, z: 0, tx: 0.02, ty: 0.15, hx: 0.2, hy: 0, L: [0.09, 1.2, 0.32], R: [-0.07, 1.22, 0.32], f: [0.14, 0.077, 0.08], g: [-0.14, 0.077, -0.06] }),
    infila0: g('herzeg', { y: 0.84, z: -0.06, tx: 0.06, ty: -0.42, hx: 0, hy: 0.36, L: [0.1, 1.14, 0.3], R: [-0.24, 1.1, -0.28], a: 0, b: 0, f: [0.16, 0.077, 0.26], g: [-0.18, 0.077, -0.32] }),
    infila1: g('herzeg', { y: 0.8, z: 0.08, tx: 0.3, ty: -0.2, hx: -0.15, hy: 0.2, L: [0.07, 1.14, 0.62], R: [-0.12, 1.1, 0.34], a: 0, b: 0, f: [0.15, 0.077, 0.44], g: [-0.17, 0.077, -0.34] }),
    infila2: g('herzeg', { y: 0.93, z: 0.04, tx: -0.12, ty: -0.1, hx: -0.4, hy: 0, L: [0.07, 1.62, 0.4], R: [-0.09, 1.2, 0.42], a: 0, b: 0, f: [0.16, 0.077, 0.3], g: [-0.18, 0.077, -0.24] }),
    fiero: g('herzeg', { y: 0.95, z: 0, tx: -0.14, ty: 0.05, hx: -0.18, hy: 0.1, L: [0.33, 0.98, 0.02], R: [0.03, 1.32, 0.27], a: 0, b: 0, f: [0.18, 0.077, 0.05], g: [-0.18, 0.077, -0.04] }),
    tirag0: g('cappels', { y: 0.68, z: 0, tx: 0.5, ty: 0, hx: -0.45, hy: 0, L: [0.17, 0.9, 0.56], R: [-0.17, 0.9, 0.56], f: [0.17, 0.077, 0.28], g: [-0.17, 0.077, -0.2] }),
    tirag1: g('cappels', { y: 0.5, z: 0.02, tx: 0.86, ty: 0, hx: -0.7, hy: 0, L: [0.18, 0.3, 0.5], R: [-0.18, 0.3, 0.5], f: [0.18, 0.077, 0.26], g: [-0.18, 0.15, -0.24], pr: -0.9 }),
    tiraC: g('cappels', { y: 0.9, z: 0, tx: -0.1, ty: -0.1, hx: -0.08, hy: 0, R: [-0.07, 1.5, 0.36], L: [0.07, 1.5, 0.56], a: 84 * G, b: 0, f: [0.13, 0.077, 0.16], g: [-0.14, 0.077, -0.12] }),
    trattieneC: g('cappels', { y: 0.92, z: 0, tx: -0.2, ty: 0.15, hx: -0.1, hy: -0.1, R: [-0.34, 1.02, 0.2], L: [0.2, 1.18, 0.24], a: 12 * G, b: -8 * G, f: [0.12, 0.077, 0.1], g: [-0.12, 0.077, -0.08] }),
    soffiaC: g('cappels', { y: 0.84, z: 0, bx: 0.08, tx: 0.34, ty: 0.05, hx: -0.12, hy: 0, R: [-0.42, 1.0, -0.06], L: [0.36, 1.06, 0.06], a: 8 * G, b: -14 * G, f: [0.14, 0.077, 0.3], g: [-0.15, 0.077, -0.26] }),
    ciaoC0: g('cappels', { y: 0.92, z: 0, tx: -0.12, ty: 0.1, hx: -0.34, hy: 0, R: [-0.34, 1.02, 0.14], L: [0.34, 1.82, 0.14], a: 10 * G, b: -8 * G, f: [0.12, 0.077, 0.08], g: [-0.13, 0.077, -0.06] }),
    ciaoC1: g('cappels', { y: 0.92, z: 0, tx: -0.12, ty: 0.1, hx: -0.34, hy: 0, R: [-0.34, 1.02, 0.14], L: [0.56, 1.74, 0.14], a: 10 * G, b: -8 * G, f: [0.12, 0.077, 0.08], g: [-0.13, 0.077, -0.06] }),
    ride0: g('cappels', { y: 0.88, z: 0, tx: -0.2, ty: -0.35, hx: -0.4, hy: 0.35, L: [0.06, 1.4, 0.58], R: [-0.13, 1.04, 0.27], f: [0.16, 0.077, 0.16], g: [-0.17, 0.077, -0.12] }),
    ride1: g('cappels', { y: 0.8, z: 0, tx: 0.38, ty: -0.25, hx: -0.3, hy: 0.25, L: [0.07, 1.26, 0.62], R: [-0.12, 0.94, 0.33], f: [0.16, 0.077, 0.16], g: [-0.17, 0.077, -0.12] }),
    formica0: g('genos', { y: 0.62, z: -0.02, tx: 0.62, ty: -0.25, hx: -0.35, hy: 0.1, L: [0.13, 0.46, 0.56], R: [-0.42, 0.84, -0.12], a: 132 * G, b: -24 * G, f: [0.16, 0.077, 0.3], g: [-0.15, 0.077, -0.3], pr: 0.5 }),
    formica1: g('genos', { y: 0.86, z: 0, tx: 0.16, ty: -0.5, hx: -0.05, hy: 0.35, L: [0.06, 1.36, 0.62], R: [-0.38, 1.02, -0.12], a: 120 * G, b: -22 * G, f: [0.15, 0.077, 0.34], g: [-0.16, 0.077, -0.28] }),
    // il Master: appoggiato al tavolo, indica, tiene la scheda e la strappa
    master0: g('herzeg', { y: 0.86, tx: 0.3, ty: 0, hx: 0.12, hy: 0, L: [0.42, 0.96, 0.42], R: [-0.42, 0.96, 0.42], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    master1: g('herzeg', { y: 0.86, tx: 0.34, ty: 0.12, hx: 0.16, hy: 0, L: [0.42, 0.96, 0.4], R: [-0.14, 1.2, 0.66], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    master2: g('herzeg', { y: 0.86, tx: 0.28, ty: -0.05, hx: 0.08, hy: 0, L: [0.42, 0.98, 0.4], R: [-0.36, 1.36, 0.5], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    master3: g('herzeg', { y: 0.86, tx: 0.42, ty: 0, hx: 0.32, hy: 0, L: [0.4, 0.96, 0.46], R: [-0.4, 0.96, 0.46], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    scheda0: g('herzeg', { y: 0.88, tx: 0.08, ty: 0, hx: 0.12, hy: 0, L: [0.2, 1.16, 0.44], R: [-0.2, 1.16, 0.44], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    scheda1: g('herzeg', { y: 0.88, tx: 0.14, ty: 0, hx: 0.05, hy: 0, L: [0.1, 1.2, 0.44], R: [-0.1, 1.2, 0.44], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    scheda2: g('herzeg', { y: 0.89, tx: -0.04, ty: 0, hx: -0.12, hy: 0, L: [0.5, 1.34, 0.32], R: [-0.5, 1.24, 0.32], f: [0.14, 0.077, 0.06], g: [-0.14, 0.077, -0.04] }),
    // Patria: alza la bandiera con due mani e la pianta a terra
    // chiuso nell'ambra: si stringe la bandiera addosso
    ambra: g('herzeg', { y: 0.88, tx: 0.12, hx: -0.1, hy: 0.1, R: [-0.08, 1.02, 0.25], L: [0.05, 1.3, 0.25], a: -4 * G, b: 0, f: [0.14, 0.077, 0.16], g: [-0.15, 0.077, -0.14] }),
    pianta0: g('herzeg', { y: 0.93, tx: -0.16, hx: -0.25, R: [-0.02, 1.52, 0.26], L: [0.1, 1.74, 0.26], a: 0, b: 0, f: avanti.f, g: avanti.g }),
    pianta1: g('herzeg', { y: 0.68, tx: 0.5, hx: -0.15, R: [0.0, 0.78, 0.42], L: [0.1, 1.02, 0.42], a: 0, b: 0, f: [0.16, 0.077, 0.4], g: [-0.18, 0.077, -0.34], pr: -0.5 }),
    // Lego in culo: pesca dalla tasca e li tira bassi, a ventaglio
    lego0: g('johan', { y: 0.84, tx: 0.12, ty: -0.75, hx: 0.05, hy: 0.45, R: [-0.36, 1.0, -0.16], L: [0.1, 1.3, 0.4], f: [0.13, 0.077, 0.2], g: [-0.15, 0.077, -0.22] }),
    spinge0: g('johan', { y: 0.82, tx: 0.2, ty: 0, hx: 0.02, hy: 0, L: [0.16, 1.26, 0.24], R: [-0.16, 1.26, 0.24], f: [0.13, 0.077, 0.3], g: [-0.15, 0.09, -0.26], pr: -0.3 }),
    spinge1: g('johan', { y: 0.8, z: 0.05, tx: 0.36, ty: 0, hx: -0.12, hy: 0, L: [0.15, 1.3, 0.66], R: [-0.15, 1.3, 0.66], f: [0.13, 0.077, 0.4], g: [-0.15, 0.13, -0.36], pr: -0.7 }),
    lego1: g('johan', { y: 0.78, tx: 0.34, ty: 0.55, hx: 0.05, hy: -0.35, R: [0.02, 1.12, 0.62], L: [0.3, 1.1, -0.1], f: [0.14, 0.077, 0.36], g: [-0.15, 0.1, -0.3], pr: 0.4 }),
    posa0: g('johan', { y: 0.86, R: [-0.1, 1.05, 0.34], L: [0.1, 1.05, 0.34], tx: 0.16, hx: 0.3 }),
    posa1: g('johan', { y: 0.5, tx: 0.72, hx: -0.1, R: [-0.1, 0.3, 0.52], L: [0.1, 0.3, 0.52], f: [0.17, 0.077, 0.2], g: [-0.17, 0.18, -0.34], pr: -1.0 }),
    // Extrabeat: la canna gira, brace e filtro alternati, busto che va a tempo
    ambraC: g('cappels', { y: 0.88, tx: 0.08, hx: -0.1, hy: 0.1, R: [-0.1, 1.0, 0.27], a: -2 * G, b: 0, f: [0.14, 0.077, 0.16], g: [-0.15, 0.077, -0.14] }),
    extra0: g('cappels', { y: 0.84, R: [-0.32, 1.2, 0.36], a: 84 * G, b: 2 * G, ty: -0.25, tx: 0.16, hx: -0.05, f: avanti.f, g: avanti.g }),
    extra1: g('cappels', { y: 0.81, R: [-0.33, 1.2, 0.34], a: -84 * G, b: -4 * G, ty: 0.2, tx: 0.18, hx: 0.1, f: avanti.f, g: avanti.g }),
    // Von: occhio al telescopio, la bomba dalla tasca, la riga, la Bibbia aperta
    mira: g('von', { y: 0.86, tx: 0.04, ty: -0.05, hx: 0.02, hy: 0, R: [-0.055, 1.585, 0.4], L: [0.06, 1.5, 0.6], a: 90 * G, b: 0, f: avanti.f, g: avanti.g }),
    rincula: g('von', { y: 0.84, bx: -0.08, tx: -0.14, ty: -0.05, hx: -0.05, hy: 0, R: [-0.055, 1.6, 0.3], L: [0.06, 1.53, 0.5], a: 84 * G, b: 0, f: avanti.f, g: avanti.g }),
    guardaOra: g('von', { y: 0.9, tx: 0.04, ty: -0.15, hx: 0.34, hy: 0.2, L: [0.02, 1.24, 0.34], R: [-0.3, 1.0, 0.12], a: 150 * G }),
    tasca: g('von', { y: 0.84, tx: 0.1, ty: -0.3, hx: 0.25, hy: -0.2, R: [-0.24, 0.92, 0.02], L: [0.28, 1.1, 0.26], a: 0, b: 0 }),
    lancia: g('von', { y: 0.92, tx: -0.22, ty: -0.7, hx: -0.1, R: [-0.34, 1.66, -0.16], L: [0.2, 1.36, 0.42], a: 0, b: 0, f: avanti.f, g: avanti.g }),
    lancia2: g('von', { y: 0.82, tx: 0.34, ty: 0.55, hx: -0.12, R: [-0.02, 1.34, 0.64], L: [0.34, 1.02, -0.06], a: 0, b: 0, f: avanti.f, g: avanti.g, pr: -0.5 }),
    fischiaV: g('von', { y: 0.92, tx: -0.08, ty: 0.1, hx: -0.15, L: [0.08, 1.52, 0.22], R: [-0.3, 1.02, 0.14], a: 150 * G }),
    tira: g('von', { y: 0.72, tx: 0.72, ty: 0, hx: 0.12, hy: 0, L: [0.03, 1.2, 0.5], R: [-0.34, 0.92, 0.0], a: 160 * G, f: avanti.f, g: avanti.g }),
    su2: g('von', { y: 0.94, tx: -0.3, ty: 0, hx: -0.45, hy: 0, L: [0.4, 1.1, -0.1], R: [-0.4, 1.1, -0.1], a: 150 * G }),
    legge0: g('von', { y: 0.9, tx: 0.08, ty: 0, hx: 0.36, hy: 0, L: [0.12, 1.16, 0.36], R: [-0.12, 1.16, 0.36], f: [0.14, 0.077, 0.12], g: [-0.14, 0.077, -0.1] }),
    legge1: g('von', { y: 0.93, tx: -0.18, ty: 0, hx: -0.4, hy: 0, L: [0.12, 1.62, 0.38], R: [-0.12, 1.62, 0.38], f: [0.16, 0.077, 0.18], g: [-0.16, 0.077, -0.16] }),
    legge2: g('von', { y: 0.82, tx: 0.16, ty: 0, hx: 0, hy: 0, L: [0.13, 1.36, 0.52], R: [-0.13, 1.36, 0.52], f: [0.16, 0.077, 0.4], g: [-0.17, 0.077, -0.34] }),
    // La Patatrakasa: il cicchetto, il coltellino, l'urlo
    offre0: g('patryk', { y: 0.92, z: 0, tx: -0.04, ty: 0.15, hx: -0.06, hy: 0.1, R: [-0.24, 1.58, 0.34], L: [0.24, 1.0, 0.14], a: 0, b: 0, f: [0.14, 0.077, 0.14], g: [-0.14, 0.077, -0.12] }),
    offre1: g('patryk', { y: 0.92, z: 0.03, tx: 0.08, ty: 0.3, hx: -0.04, hy: -0.15, R: [-0.03, 1.74, 0.46], L: [0.24, 1.24, 0.34], a: 0, b: 0, f: [0.14, 0.077, 0.2], g: [-0.14, 0.077, -0.18] }),
    guardaP: g('patryk', { y: 0.93, z: 0, tx: -0.08, ty: 0, hx: -0.2, hy: 0, R: [-0.24, 1.1, 0.26], L: [0.25, 1.0, 0.04], a: 0, b: 0, f: [0.15, 0.077, 0.08], g: [-0.14, 0.077, -0.06] }),
    ditoP: g('patryk', { y: 0.9, z: 0.05, tx: 0.12, ty: -0.45, hx: -0.12, hy: 0.35, L: [0.06, 1.3, 0.72], R: [-0.28, 1.08, 0.1], a: 0, b: 0, f: [0.14, 0.077, 0.24], g: [-0.14, 0.077, -0.2] }),
    beve0: g('patryk', { y: 0.88, z: 0, tx: 0.02, ty: 0.1, hx: -0.02, hy: 0.1, R: [-0.2, 1.4, 0.4], L: [0.24, 1.0, 0.14], a: 0, b: 0 }),
    beve1: g('patryk', { y: 0.9, z: 0, tx: -0.2, ty: 0.1, hx: -0.5, hy: 0, R: [-0.04, 1.66, 0.13], L: [0.32, 1.06, 0.02], a: -118 * G, b: 0, f: [0.15, 0.077, 0.16], g: [-0.15, 0.077, -0.14] }),
    beve2: g('patryk', { y: 0.84, z: 0, tx: 0.06, ty: 0, hx: -0.2, hy: 0, R: [-0.46, 1.06, 0.16], L: [0.46, 1.06, 0.16], a: 60 * G, f: [0.2, 0.077, 0.14], g: [-0.2, 0.077, -0.12] }),
    apre: g('patryk', { y: 0.78, z: 0, tx: 0.24, ty: -0.5, hx: 0.05, R: [-0.36, 1.16, 0.08], L: [0.06, 1.3, 0.36], a: 60 * G, b: 0, f: avanti.f, g: avanti.g }),
    corre: g('patryk', { y: 0.7, z: 0, tx: 0.72, ty: -0.3, hx: -0.5, R: [-0.38, 1.06, -0.3], L: [0.3, 1.0, -0.28], a: 150 * G, b: 0, f: [0.13, 0.077, 0.46], g: [-0.14, 0.12, -0.46], pr: -0.7 }),
    lamina0: g('patryk', { y: 0.82, z: 0, tx: 0.16, ty: -0.5, R: [-0.3, 1.26, 0.12], L: [0.1, 1.36, 0.46], a: 80 * G, f: avanti.f, g: avanti.g }),
    lamina1: g('patryk', { y: 0.8, z: 0, tx: 0.26, ty: 0.2, R: [-0.06, 1.18, 0.62], L: [0.14, 1.36, 0.4], a: 92 * G, f: avanti.f, g: avanti.g }),
    lamina2: g('patryk', { y: 0.8, z: 0, tx: 0.2, ty: 0.25, R: [0.02, 1.42, 0.6], L: [0.14, 1.34, 0.4], a: 70 * G, b: 24 * G, f: avanti.f, g: avanti.g }),
    ninja: g('patryk', { y: 0.58, z: 0, tx: 0.42, ty: -0.2, hx: -0.3, hy: 0, R: [-0.36, 0.92, 0.58], L: [0.38, 0.86, -0.32], a: 88 * G, b: -8 * G, f: [0.17, 0.077, 0.4], g: [-0.18, 0.17, -0.46], pr: -1.0 }),
    inspira: g('patryk', { y: 0.92, z: -0.06, tx: -0.42, ty: 0, hx: -0.42, hy: 0, L: [0.46, 1.22, -0.2], R: [-0.46, 1.22, -0.2], f: [0.18, 0.077, 0.26], g: [-0.18, 0.077, -0.24] }),
    urla: g('patryk', { y: 0.78, z: 0.02, tx: 0.42, ty: 0, hx: -0.42, hy: 0, L: [0.5, 1.02, -0.22], R: [-0.5, 1.02, -0.22], f: [0.2, 0.077, 0.4], g: [-0.2, 0.077, -0.34], pr: -0.4 }),
    // Arbi: spiega con le mani, tiene ferma la presa, fischia alla bike life
    spiega0: g('arbi', { y: 0.88, tx: 0.16, ty: -0.2, hx: 0, L: [0.3, 1.36, 0.38], R: [-0.3, 1.1, 0.3] }),
    spiega1: g('arbi', { y: 0.88, tx: 0.2, ty: 0.2, hx: 0.05, L: [0.3, 1.1, 0.3], R: [-0.3, 1.38, 0.38] }),
    avvinghia: g('arbi', { y: 0.86, tx: 0.1, ty: 0, hx: 0, hy: 0, L: [0.4, 1.05, 0.0], R: [-0.4, 1.05, 0.0], f: [0.15, 0.077, 0.24], g: [-0.16, 0.077, -0.26] }),
    fischia: g('arbi', { y: 0.93, tx: -0.14, ty: 0.1, hx: -0.25, L: [0.1, 1.5, 0.24], R: [-0.36, 1.66, 0.1] }),
    // Smalto fresco: si soffia sulle unghie, poi le mostra
    soffia: g('emma', { y: 0.9, tx: 0.08, ty: 0.1, hx: 0.1, hy: 0, L: [0.09, 1.38, 0.28], R: [-0.09, 1.36, 0.28] }),
    mostra: g('emma', { y: 0.9, tx: -0.1, ty: 0, hx: -0.1, L: [0.36, 1.42, 0.3], R: [-0.36, 1.42, 0.3] }),
    // ...lo prende per i capelli e tira
    afferra: g('emma', { y: 0.86, tx: 0.42, ty: 0.5, hx: 0.05, hy: -0.3, R: [-0.04, 1.62, 0.72], L: [0.3, 1.12, 0.24], f: avanti.f, g: avanti.g, pr: -0.4 }),
    strattona: g('emma', { y: 0.82, tx: 0.1, ty: 0.15, hx: 0.05, hy: -0.1, R: [-0.02, 1.36, 0.6], L: [0.34, 1.1, 0.2], f: avanti.f, g: avanti.g }),
    // Colpo alle spalle: si rannicchia e sparisce, riappare e affonda
    rannicchia: g('emma', { y: 0.6, tx: 0.55, ty: 0, hx: 0.1, L: [0.1, 0.95, 0.3], R: [-0.1, 0.92, 0.3], pr: -0.5 }),
    piomba: g('emma', { y: 0.94, tx: -0.12, ty: 0, hx: 0.05, L: [0.34, 1.72, 0.14], R: [-0.34, 1.72, 0.14] }),
    lancia0: g('emma', { R: [-0.36, 1.56, -0.04], L: [0.14, 1.3, 0.36], ty: -0.6 }),
    lancia1: g('emma', { R: [0.0, 1.36, 0.6], L: [0.34, 1.08, 0.0], ty: 0.5, tx: 0.16, f: avanti.f, g: avanti.g, y: avanti.y }),
    // si guarda le unghie
    unghie: g('emma', { y: 0.9, tx: -0.05, ty: 0.15, hx: 0.2, hy: 0.15, L: [0.18, 0.98, 0.08], R: [-0.05, 1.38, 0.33], f: [0.13, 0.077, 0.1], g: [-0.12, 0.077, -0.06] }),
    // Tavolozza: si passa la lama davanti agli occhi
    intinge0: g('ricky', { y: 0.86, R: [-0.34, 1.06, 0.3], L: [0.16, 1.22, 0.36], a: 60 * G, b: 40 * G, ty: -0.2, hx: 0.2 }),
    intinge1: g('ricky', { y: 0.92, R: [-0.24, 1.42, 0.3], L: [0.12, 1.5, 0.34], a: 4 * G, b: -6 * G, ty: 0.05, tx: -0.08, hx: -0.12 }),
    // "Chiamo ammio cuggino": mano alla bocca, spada in alto
    chiama2: g('ricky', { y: 0.92, L: [0.09, 1.55, 0.22], R: [-0.34, 1.62, 0.12], a: -10 * G, b: -16 * G, ty: 0.2, tx: -0.12, hx: -0.2 }),
    schizza: g('ricky', { R: [-0.08, 1.38, 0.54], a: 76 * G, L: [0.32, 1.06, 0.02], ty: 0.4, tx: 0.12, f: avanti.f, g: avanti.g, y: avanti.y }),
    // Capolavoro: pennellate larghe, poi il fendente
    dipinge0: g('ricky', { y: 0.9, R: [-0.42, 1.66, 0.3], a: 40 * G, b: -34 * G, L: [0.36, 1.1, 0.1], ty: -0.5, tx: -0.06, hx: -0.15 }),
    dipinge1: g('ricky', { y: 0.86, R: [0.02, 1.18, 0.5], a: 76 * G, b: 34 * G, L: [0.38, 1.2, 0.05], ty: 0.45, tx: 0.12, hx: -0.05 }),
    alza: g('ricky', { y: 0.95, R: [-0.1, 1.9, 0.02], L: [0.03, 1.82, 0.06], a: -60 * G, tx: -0.24, ty: -0.1, hx: -0.2, f: [0.14, 0.077, 0.3], g: [-0.15, 0.077, -0.3] }),
    squarcia: g('ricky', { y: 0.72, R: [-0.04, 0.86, 0.5], L: [0.05, 0.96, 0.44], a: 118 * G, tx: 0.5, ty: 0.05, hx: -0.2, f: [0.14, 0.077, 0.46], g: [-0.16, 0.077, -0.36], pr: -0.5 }),
    petto: g('genos', { y: 0.88, tx: -0.14, ty: 0.05, hx: -0.1, hy: 0.1, L: [0.44, 1.2, -0.12], R: [-0.46, 1.1, -0.1], a: 150 * G, f: [0.17, 0.077, 0.24], g: [-0.17, 0.077, -0.24] }),
    tiroGenos: g('genos', { tx: -0.04, ty: -0.05, L: [0.4, 1.02, 0.05], R: [-0.4, 0.98, 0.02], a: 130 * G }),
    tiroJohan: g('johan', { R: [-0.04, 1.44, 0.6], ty: 0.3, tx: 0.04, a: 8 * G, L: [0.2, 1.2, 0.2] }),
    tessera: g('herzeg', { R: [-0.12, 1.32, 0.3], L: [0.0, 1.22, 0.32], tx: 0.14, a: 30 * G, hx: 0.25 }),
    carica: g('herzeg', { y: 0.8, R: [-0.28, 1.16, -0.06], L: [0.12, 1.3, 0.5], tx: 0.32, ty: -0.6, a: 86 * G, f: avanti.f, g: avanti.g }),
    lama0: g('herzeg', { y: 0.84, R: [-0.24, 1.16, 0.1], L: [0.12, 1.38, 0.52], tx: 0.18, ty: -0.45, a: 88 * G, f: avanti.f, g: avanti.g }),
    lama1: g('herzeg', { y: 0.83, R: [-0.06, 1.2, 0.36], L: [0.12, 1.38, 0.52], tx: 0.24, ty: 0.05, a: 88 * G, f: avanti.f, g: avanti.g }),
    chiama: g('herzeg', { L: [0.06, 1.53, 0.2], R: [-0.36, 0.95, 0.1], ty: 0.1, hx: -0.1 }),
    fuma: g('johan', { L: [0.2, 1.0, 0.18], R: [-0.03, 1.53, 0.2], ty: 0.1, tx: -0.04, hx: -0.14, a: 80 * G, b: -20 * G }),
    evoca: g('johan', { y: 0.9, L: [0.34, 1.86, 0.12], R: [-0.34, 1.86, 0.12], ty: 0.05, tx: -0.14, hx: -0.3 }),
    indica: g('johan', { R: [-0.04, 1.46, 0.6], L: [0.24, 0.98, 0.1], ty: 0.35, tx: 0.08 }),
    mangia0: g('cappels', { L: [0.09, 1.3, 0.34], R: [-0.09, 1.3, 0.34], ty: 0, tx: 0.08, hx: 0.12, hy: 0.35 }),
    mangia1: g('cappels', { L: [0.08, 1.5, 0.24], R: [-0.08, 1.5, 0.24], ty: 0, tx: 0.12, hx: -0.02, hy: 0.35 }),
    // Cappels nel menu: la diva
    diva0: g('cappels', { y: 0.88, z: 0, tx: -0.1, ty: 0.15, tz: -0.3, hx: -0.16, hy: -0.4, bz: 0.32, L: [0.38, 1.52, 0.16], R: [-0.21, 0.97, 0.03], f: [0.2, 0.077, 0.16], g: [0.02, 0.077, -0.04], pl: 0.35 }),
    diva1: g('cappels', { y: 0.87, z: 0, tx: 0.02, ty: -0.3, tz: 0.28, hx: 0.04, hy: 0.6, bz: -0.3, L: [0.12, 1.5, 0.2], R: [-0.21, 0.97, 0.03], f: [-0.02, 0.077, 0.14], g: [-0.2, 0.077, -0.06], pl: 0.4 }),
    rappa0: g('cappels', { R: [-0.3, 1.04, 0.46], a: 2 * G, b: -4 * G, L: [0.34, 1.42, 0.4], ty: -0.1, tx: 0.12, hx: 0.05 }),
    rappa1: g('cappels', { y: 0.83, R: [-0.3, 1.0, 0.48], a: 8 * G, b: -4 * G, L: [0.22, 1.1, 0.5], ty: -0.35, tx: 0.24, hx: -0.12 })
  };
  const ritratti = {
    mubarak: g('mubarak', { y: 0.93, z: 0, tx: 0.02, ty: -0.18, hx: 0.1, hy: 0.16, L: [0.28, 1.02, 0.14], R: [-0.32, 1.02, 0.28], a: 30 * G, b: -26 * G, f: [0.14, 0.077, 0.12], g: [-0.15, 0.077, -0.1] }),
    etapo: g('etapo', { y: 0.95, tx: -0.02, ty: -0.12, hx: -0.02, hy: 0.14, L: [0.38, 1.1, 0.22], R: [-0.38, 1.16, 0.26] }),
    victor: g('victor', { y: 0.9, ty: -0.12, tx: 0, hy: 0.12, hx: -0.03, L: [0.3, 1.0, 0.14], R: [-0.33, 1.12, 0.28], a: 14 * G, b: -8 * G, f: [0.14, 0.077, 0.1], g: [-0.14, 0.077, -0.08] }),
    kevin: g('kevin', { y: 0.92, ty: -0.15, tx: 0, hy: 0.15, hx: -0.05, L: [0.26, 1.02, 0.12], R: [-0.32, 1.12, 0.26], a: 12 * G, b: -10 * G, f: [0.14, 0.077, 0.1], g: [-0.14, 0.077, -0.08] }),
    peter: g('peter', { y: 0.92, ty: -0.2, tx: 0, hy: 0.22, hx: -0.03, L: [0.31, 1.0, 0.06], R: [-0.26, 1.12, 0.3], a: 58 * G, b: -4 * G, f: [0.12, 0.077, 0.12], g: [-0.13, 0.077, -0.08] }),
    kiai: g('kiai', { y: 0.88, ty: -0.25, tx: 0.02, hy: 0.24, hx: 0.02, L: [0.12, 1.34, 0.4], R: [-0.2, 1.02, 0.12], f: [0.12, 0.077, 0.18], g: [-0.13, 0.077, -0.14] }),
    lorenza: g('lorenza', { y: 0.92, ty: -0.05, hy: 0.1, hx: -0.06, R: [-0.23, 1.0, -0.03], L: [0.23, 1.0, -0.03], f: [0.12, 0.077, 0.08], g: [-0.12, 0.077, -0.06] }),
    von: g('von', { y: 0.9, ty: -0.1, hy: 0.1, hx: 0.02, L: [0.28, 0.99, 0.12], R: [-0.3, 1.08, 0.3], a: 11 * G, b: -17 * G }),
    genos: g('genos', { y: 0.9, ty: -0.1, hy: 0.1, R: [-0.33, 0.98, 0.14], a: 176 * G, b: 0, L: [0.32, 0.94, 0.12] }),
    patryk: g('patryk', { y: 0.9, z: 0, tx: 0.08, ty: 0, hx: 0.1, hy: 0.14, R: [-0.1, 1.04, 0.22], L: [0.08, 1.08, 0.24], f: [0.09, 0.077, 0.04], g: [-0.09, 0.077, 0] }),
    arbi: g('arbi', { y: 0.9, tx: 0, ty: -0.1, hy: 0.12, hx: 0, R: [-0.3, 0.98, 0.14], L: [0.16, 1.3, 0.34], f: [0.13, 0.077, 0.12], g: [-0.13, 0.077, -0.1] }),
    emma: g('emma', { y: 0.9, tx: 0.04, ty: -0.1, hy: 0.12, hx: 0.02, R: [-0.2, 1.38, 0.3], L: [0.32, 1.02, 0.16], f: [0.12, 0.077, 0.14], g: [-0.13, 0.077, -0.12] }),
    ricky: g('ricky', { y: 0.9, ty: -0.1, hy: 0.1, R: [-0.36, 1.12, 0.24], a: 12 * G, b: -14 * G, L: [0.3, 0.96, 0.12] }),
    herzeg: g('herzeg', { y: 0.9, ty: -0.05, hy: 0.05, R: [-0.46, 1.12, 0.16], a: 3 * G, b: -7 * G, L: [0.36, 0.96, 0.1] }),
    johan: g('johan', { y: 0.9, ty: -0.1, hy: 0.1, R: [-0.1, 1.4, 0.3], L: [0.31, 1.04, 0.08] }),
    cappels: g('cappels', { y: 0.9, ty: -0.1, hy: 0.12, L: [0.3, 0.98, 0.12], R: [-0.42, 1.1, 0.2], a: 4 * G, b: -8 * G })
  };
  // le pose del menu di scelta: due a testa, che si danno il cambio (quella di Cappels e' diva0/diva1)
  const mostra = {
    // Etapo sospeso a braccia aperte, come un'apparizione: i palmi in su, poi il mento al cielo
    etapo: [g('etapo', { y: 0.97, z: 0, tx: -0.08, ty: 0, hx: 0.04, hy: 0, L: [0.62, 1.22, 0.16], R: [-0.62, 1.22, 0.16], f: [0.09, 0.17, 0.02], g: [-0.08, 0.24, -0.1], pl: 0.75, pr: 0.85 }),
      g('etapo', { y: 0.99, z: 0, tx: -0.2, ty: 0, hx: -0.3, hy: 0, L: [0.66, 1.5, 0.08], R: [-0.66, 1.5, 0.08], f: [0.08, 0.16, 0.0], g: [-0.07, 0.27, -0.14], pl: 0.85, pr: 0.95 })],
    // Mubarak: le mani sullo spadone piantato, la testa bassa; poi la alza e gli occhi bruciano di nero
    mubarak: [g('mubarak', { y: 0.935, z: 0, tx: 0.1, ty: 0, hx: 0.26, hy: 0, R: [-0.02, 1.2, 0.36], a: 176 * G, b: 0, L: [0.03, 1.3, 0.34], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.05] }),
      g('mubarak', { y: 0.945, z: 0, tx: -0.04, ty: 0.05, hx: -0.04, hy: 0.1, R: [-0.02, 1.2, 0.36], a: 176 * G, b: 0, L: [0.03, 1.3, 0.34], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.05] })],
    // Victor fa vedere la slot sul portatile, tira la leva immaginaria ed esulta
    victor: [g('victor', { y: 0.94, z: 0, tx: 0.02, ty: 0.05, hx: 0.1, hy: 0.15, L: [0.2, 1.02, 0.42], R: [-0.2, 1.02, 0.42], a: 0, b: 0, f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.04] }),
      g('victor', { y: 0.95, z: 0, tx: -0.06, ty: -0.1, hx: -0.08, hy: 0.2, L: [0.34, 1.72, 0.2], R: [-0.32, 1.06, 0.24], a: 20 * G, b: -12 * G, f: [0.15, 0.077, 0.08], g: [-0.15, 0.077, -0.05] })],
    // Kevin sta li' tranquillo, si accorge di chi gioca, gli fa il dito medio e poi fa il galletto
    kevin: [g('kevin', { y: 0.948, z: 0, tx: 0.0, ty: 0.12, hx: 0.02, hy: 0.45, L: [0.33, 0.93, 0.07], R: [-0.33, 0.92, 0.05], f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.03] }),
      g('kevin', { y: 0.952, z: 0, tx: -0.05, ty: 0.0, hx: -0.12, hy: 0.0, L: [0.36, 0.97, 0.08], R: [-0.36, 0.97, 0.06], f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.03] }),
      g('kevin', { y: 0.95, z: 0, tx: -0.04, ty: 0.0, hx: -0.08, hy: 0.0, L: [0.36, 0.97, 0.05], R: [-0.24, 1.5, 0.4], f: [0.15, 0.077, 0.09], g: [-0.15, 0.077, -0.05] }),
      g('kevin', { y: 0.952, z: 0, tx: -0.1, ty: 0.05, hx: -0.12, hy: 0.15, L: [0.4, 1.02, 0.03], R: [-0.4, 1.02, 0.03], f: [0.15, 0.077, 0.07], g: [-0.15, 0.077, -0.04] })],
    // Peter fruga nel borsello, ne esce di tutto, e alla fine trova il machete
peter: [g('peter', { y: 0.94, z: 0, tx: 0.1, tz: -0.1, ty: 0.05, hx: 0.42, hy: 0.42, R: [0.05, 1.1, 0.27], a: 0, b: 0, L: [0.2, 1.03, 0.045], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.03] }),
      g('peter', { y: 0.955, z: 0, tx: -0.08, ty: -0.1, hx: -0.16, hy: -0.12, R: [-0.33, 1.42, 0.3], a: 6 * G, b: -14 * G, L: [0.3, 1.02, 0.05], f: [0.14, 0.077, 0.08], g: [-0.15, 0.077, -0.04] }),
      g('peter', { y: 0.95, z: 0, tx: 0, ty: -0.1, hx: 0, hy: 0.15, R: [-0.27, 1.14, 0.28], a: 52 * G, b: -6 * G, L: [0.29, 1.02, 0.06], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.03] }),
      // tira fuori e guarda, poi butta via; il machete lo sfila con la destra, come da un fodero
      g('peter', { y: 0.95, z: 0, tx: 0, ty: -0.05, hx: 0.1, hy: 0.2, R: [-0.02, 1.08, 0.27], a: 0, b: 0, L: [0.15, 1.46, 0.38], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.03] }),
      g('peter', { y: 0.95, z: 0, tx: -0.04, ty: 0.25, hx: 0.12, hy: 0.45, R: [-0.02, 1.08, 0.27], a: 0, b: 0, L: [0.46, 1.4, 0.22], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.03] }),
      g('peter', { y: 0.94, z: 0, tx: 0.12, tz: -0.08, ty: 0.3, hx: 0.42, hy: 0.35, R: [0.15, 1.1, 0.13], a: 178 * G, b: 0, L: [0.29, 0.98, 0.1], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.03] }),
      g('peter', { y: 0.955, z: 0, tx: -0.02, ty: 0.1, hx: 0.1, hy: 0.2, R: [0.1, 1.6, 0.24], a: 172 * G, b: 0, L: [0.3, 1.0, 0.08], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.03] })],
    // Kiai palleggia tutto fiero, una pallina gli cade in testa, e lui fa finta di niente
kiai: [g('kiai', { y: 0.94, z: 0, tx: -0.03, ty: 0, hx: -0.1, hy: 0, R: [-0.24, 1.08, 0.36], L: [0.24, 1.08, 0.36], f: [0.13, 0.077, 0.06], g: [-0.13, 0.077, -0.04] }),
      g('kiai', { y: 0.89, z: 0, tx: -0.02, ty: 0, hx: 0.05, hy: -0.12, R: [-0.31, 1.02, 0.2], L: [0.12, 1.75, 0.08], f: [0.14, 0.077, 0.08], g: [-0.13, 0.077, -0.06] }),
      g('kiai', { y: 0.93, z: 0, tx: -0.1, ty: 0, hx: -0.5, hy: 0, R: [-0.24, 1.08, 0.36], L: [0.24, 1.08, 0.36], f: [0.13, 0.077, 0.06], g: [-0.13, 0.077, -0.04] }),
      g('kiai', { y: 0.38, z: -0.2, tx: 1.15, ty: 0, hx: -0.35, hy: 0, R: [-0.3, 0.3, 0.4], L: [0.3, 0.3, 0.4], f: [0.15, 0.077, 0.02], g: [-0.15, 0.12, -0.16], pr: 0.5 })],
    // Lorenza batte il piede spazientita, poi salta e sbraccia: "ehi, sono quaggiu'!"
    lorenza: [g('lorenza', { y: 0.945, z: 0, bz: 0.14, tx: -0.02, ty: 0, tz: -0.1, hx: -0.14, hy: 0.15, R: [-0.23, 1.02, -0.05], L: [0.23, 1.02, -0.05], f: [0.13, 0.077, 0.12], g: [-0.09, 0.077, -0.04] }),
      g('lorenza', { y: 0.94, z: 0, tx: -0.06, ty: 0, hx: -0.18, hy: 0.05, R: [-0.38, 1.84, 0.12], L: [0.34, 1.78, 0.12], f: [0.11, 0.1, 0.05], g: [-0.11, 0.1, -0.03], pl: -0.4, pr: -0.4 })],
    // Genos fa il figo, il quadrante si accende da solo, lui abbassa gli occhi e... parte un raggio per sbaglio. Lo copre e fa finta di niente
    genos: [g('genos', { y: 0.945, z: 0, tx: -0.05, ty: -0.08, hx: -0.08, hy: 0.15, R: [-0.34, 0.885, 0.12], a: 180 * G, b: 4 * G, L: [0.235, 1.0, -0.06], f: [0.14, 0.077, 0.08], g: [-0.13, 0.077, -0.04] }),
      g('genos', { y: 0.93, z: 0, tx: 0.03, ty: 0, hx: 0.5, hy: 0, R: [-0.34, 0.885, 0.12], a: 180 * G, b: 4 * G, L: [0.34, 1.22, 0.34], f: [0.14, 0.077, 0.08], g: [-0.13, 0.077, -0.04] }),
      g('genos', { y: 0.84, z: -0.07, tx: -0.4, ty: 0, hx: 0.05, hy: 0, R: [-0.52, 1.2, 0.0], a: 128 * G, b: -40 * G, L: [0.52, 1.42, 0.02], f: [0.17, 0.12, 0.26], g: [-0.16, 0.077, -0.24], pl: -0.35 }),
      g('genos', { y: 0.92, z: 0, tx: 0.12, ty: -0.1, hx: 0.06, hy: 0, R: [-0.34, 0.885, 0.12], a: 180 * G, b: 4 * G, L: [0.0, 1.27, 0.33], f: [0.14, 0.077, 0.08], g: [-0.13, 0.077, -0.04] })],
    // Herzeg pianta la bandiera e si batte il pugno sul cuore
    herzeg: [g('herzeg', { y: 0.945, z: 0, tx: -0.12, ty: 0, hx: -0.14, hy: 0.1, R: [-0.41, 1.2, 0.16], a: 0, b: 0, L: [0.06, 1.35, 0.17], f: [0.19, 0.077, 0.04], g: [-0.19, 0.077, -0.04] }),
      g('herzeg', { y: 0.945, z: 0, tx: -0.1, ty: 0, hx: -0.14, hy: 0.1, R: [-0.41, 1.2, 0.16], a: 0, b: 0, L: [0.14, 1.35, 0.4], f: [0.19, 0.077, 0.04], g: [-0.19, 0.077, -0.04] })],
    // Johan pensa con la mano sul mento, poi alza il dito
    johan: [g('johan', { y: 0.945, z: 0, tx: 0.08, ty: -0.05, hx: 0.16, hy: 0.25, R: [-0.07, 1.42, 0.26], L: [0.31, 1.04, 0.08], f: [0.12, 0.077, 0.05], g: [-0.11, 0.077, -0.04] }),
      g('johan', { y: 0.945, z: 0, tx: -0.04, ty: 0.1, hx: -0.08, hy: 0, R: [-0.27, 1.6, 0.26], L: [0.23, 1.0, -0.05], f: [0.12, 0.077, 0.05], g: [-0.11, 0.077, -0.04] })],
    // Ricky prende le misure col pollice, poi da' una pennellata in aria
    ricky: [g('ricky', { y: 0.945, z: 0, tx: -0.02, ty: -0.2, hx: 0.04, hy: 0.15, L: [0.05, 1.53, 0.6], R: [-0.34, 1.0, 0.1], a: 150 * G, b: -14 * G, f: [0.13, 0.077, 0.08], g: [-0.13, 0.077, -0.06] }),
      g('ricky', { y: 0.945, z: 0, tx: 0.02, ty: 0.15, hx: -0.02, hy: 0.0, L: [0.235, 1.0, -0.05], R: [-0.24, 1.3, 0.42], a: 40 * G, b: -8 * G, f: [0.13, 0.077, 0.08], g: [-0.13, 0.077, -0.06] })],
    // Emma si guarda le unghie, poi ci soffia sopra
    emma: [g('emma', { y: 0.945, z: 0, bz: 0.2, tx: -0.02, ty: 0.05, tz: -0.18, hx: 0.24, hy: -0.45, R: [-0.15, 1.38, 0.34], L: [0.22, 1.04, -0.05], f: [0.17, 0.077, 0.1], g: [-0.05, 0.077, -0.04], pl: 0.2 }),
      g('emma', { y: 0.945, z: 0, bz: 0.2, tx: 0.08, ty: 0, tz: -0.12, hx: 0.16, hy: -0.2, R: [-0.08, 1.34, 0.36], L: [0.22, 1.04, -0.05], f: [0.17, 0.077, 0.1], g: [-0.05, 0.077, -0.04], pl: 0.2 })],
    // Arbi balla: il resto (ondeggio, faccia che si allunga) lo fa la vista a tempo di musica
    arbi: [g('arbi', { y: 0.86, z: 0, tx: -0.04, ty: 0, hx: -0.06, hy: 0, L: [0.41, 1.52, 0.14], R: [-0.41, 1.26, 0.14], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.02] }),
      g('arbi', { y: 0.86, z: 0, tx: -0.04, ty: 0, hx: -0.06, hy: 0, L: [0.41, 1.26, 0.14], R: [-0.41, 1.52, 0.14], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.02] })],
    // La Patatrakasa brinda, un po' storto
    patryk: [g('patryk', { y: 0.945, z: 0, bx: 0.03, tx: -0.08, ty: 0.15, tz: 0.12, hx: -0.12, hy: 0.0, R: [-0.24, 1.64, 0.36], a: 8 * G, b: -10 * G, L: [0.235, 1.0, -0.05], f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.04] }),
      g('patryk', { y: 0.935, z: 0, bx: -0.03, tx: 0.06, ty: -0.1, tz: -0.1, hx: 0.08, hy: 0.25, R: [-0.2, 1.2, 0.34], a: 16 * G, b: -8 * G, L: [0.3, 1.04, 0.1], f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.04] })],
    // Von scruta col telescopio, l'altra mano in tasca; poi lo abbassa e guarda di lato
    von: [g('von', { y: 0.945, z: 0, tx: 0.02, ty: 0.05, hx: 0.0, hy: 0, R: [-0.055, 1.628, 0.365], a: 90 * G, b: 0, L: [0.215, 0.93, -0.03], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.05] }),
      g('von', { y: 0.945, z: 0, tx: -0.03, ty: 0.1, hx: -0.04, hy: 0.5, R: [-0.3, 1.12, 0.26], a: 26 * G, b: -8 * G, L: [0.215, 0.93, -0.03], f: [0.13, 0.077, 0.07], g: [-0.13, 0.077, -0.05] })]
  };
  // ---------- i balletti di vittoria: qui le figure, il ritmo e i passi stanno in vista.js (balla). L'ultima figura e' il finale ----------
  const pp = { f: [0.14, 0.077, 0.05], g: [-0.14, 0.077, -0.03] }, su = function (id, o) { return g(id, Object.assign({ y: 0.92, z: 0, tx: 0, ty: 0, hx: 0, hy: 0 }, pp, o)); };
  const balli = {
    // Mubarak non balla: la spada piantata, le braccia che chiamano le ombre, e lo spadone in spalla
    mubarak: [speciali.trama0, su('mubarak', { y: 0.95, tx: -0.14, hx: -0.16, L: [0.56, 1.5, 0.2], R: [-0.56, 1.5, 0.2], a: 0, b: -20 * G, f: [0.18, 0.077, 0.08], g: [-0.18, 0.077, -0.06] }), speciali.spallaM],
    // Victor molleggia col portatile in mano, e alla fine fa piovere banconote
    victor: [su('victor', { y: 0.9, tz: 0.1, L: [0.34, 1.62, 0.24], R: [-0.32, 1.08, 0.26], a: 20 * G, b: -10 * G, hy: 0.15, f: [0.16, 0.077, 0.06], g: [-0.16, 0.077, -0.02] }), su('victor', { y: 0.88, tz: -0.1, L: [0.32, 1.2, 0.34], R: [-0.36, 1.46, 0.22], a: 20 * G, b: -14 * G, hy: -0.15, f: [0.16, 0.077, 0.06], g: [-0.16, 0.077, -0.02] }),
      su('victor', { y: 0.95, tx: -0.12, hx: -0.2, L: [0.24, 1.66, 0.36], R: [-0.36, 1.02, 0.18], a: 150 * G, b: -10 * G, f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.05] })],
    // Il galletto: gomiti che sbattono come ali, testa che becca, ginocchia alte, e alla fine il dito medio a chi guarda
    etapo: [su('etapo', { y: 0.97, tx: -0.1, ty: 0, hx: -0.05, hy: 0, L: [0.5, 1.1, 0.16], R: [-0.5, 1.1, 0.16], f: [0.09, 0.17, 0.02], g: [-0.08, 0.24, -0.1], pl: 0.75, pr: 0.85 }), su('etapo', { y: 0.99, tx: -0.24, ty: 0, hx: -0.34, hy: 0, L: [0.62, 1.56, 0.06], R: [-0.62, 1.56, 0.06], f: [0.08, 0.16, 0], g: [-0.07, 0.27, -0.14], pl: 0.85, pr: 0.95 })],
    kevin: [su('kevin', { y: 0.88, tx: 0.08, L: [0.33, 1.2, 0.2], R: [-0.33, 1.2, 0.2], f: [0.14, 0.4, 0.26], g: [-0.13, 0.077, -0.02], pl: 0.3 }), su('kevin', { y: 0.88, tx: 0.08, L: [0.33, 1.2, 0.2], R: [-0.33, 1.2, 0.2], f: [0.13, 0.077, -0.02], g: [-0.14, 0.4, 0.26], pr: 0.3 }),
      su('kevin', { y: 0.95, tx: -0.06, hx: -0.1, L: [0.38, 1.0, 0.04], R: [-0.24, 1.5, 0.4], f: [0.17, 0.077, 0.08], g: [-0.17, 0.077, -0.04] })],
    // Peter: due molleggi, backflip, e il gesto della foto con la mano che punta in giu'
    peter: [su('peter', { y: 0.9, tz: 0.12, R: [-0.24, 1.24, 0.3], a: 20 * G, b: -8 * G, L: [0.3, 1.0, 0.12], f: [0.17, 0.077, 0.05], g: [-0.16, 0.077, 0.0], hy: 0.2 }), su('peter', { y: 0.9, tz: -0.12, R: [-0.3, 1.08, 0.22], a: 20 * G, b: -8 * G, L: [0.24, 1.22, 0.3], f: [0.17, 0.077, 0.05], g: [-0.16, 0.077, 0.0], hy: -0.2 }),
      su('peter', { y: 0.74, tx: 0.35, R: [-0.3, 0.98, -0.16], a: 150 * G, b: -10 * G, L: [0.3, 0.98, -0.16], f: [0.13, 0.077, 0.04], g: [-0.13, 0.077, 0.02] }), su('peter', { y: 0.98, tx: -0.1, hx: -0.2, R: [-0.24, 1.12, 0.34], a: 30 * G, b: 0, L: [0.24, 1.12, 0.34], f: [0.11, 0.5, 0.3], g: [-0.11, 0.5, 0.3], pl: 0.6, pr: 0.6 }),
      su('peter', { y: 0.95, tx: -0.06, tz: -0.08, hx: -0.06, hy: 0.12, R: [-0.36, 1.8, 0.26], a: 0, b: 0, L: [0.27, 0.98, 0.1], f: [0.16, 0.077, 0.05], g: [-0.15, 0.077, 0.0] })],
    // Kata a tempo di techno: pugno, parata alta, pugno, calcio, e l'inchino
    kiai: [su('kiai', { y: 0.78, ty: 0.35, R: [-0.06, 1.3, 0.6], L: [0.22, 0.98, -0.02], f: [0.36, 0.077, 0.03], g: [-0.36, 0.077, 0.0] }), su('kiai', { y: 0.76, ty: -0.2, R: [-0.22, 0.98, 0.0], L: [-0.02, 1.74, 0.26], f: [0.37, 0.077, 0.03], g: [-0.35, 0.077, 0.0] }),
      su('kiai', { y: 0.78, ty: -0.35, L: [0.06, 1.3, 0.6], R: [-0.22, 0.98, -0.02], f: [0.36, 0.077, 0.03], g: [-0.36, 0.077, 0.0] }), su('kiai', { y: 0.975, bz: -0.3, tz: -0.22, tx: 0, ty: -0.1, hy: -0.4, R: [-0.34, 1.16, 0.12], L: [0.36, 1.2, 0.18], f: [0.05, 0.077, 0.0], g: [-0.76, 1.36, 0.1], pr: 0.2 }),
      su('kiai', { y: 0.985, R: [-0.21, 0.98, 0.03], L: [0.21, 0.98, 0.03], f: [0.08, 0.077, 0.01], g: [-0.08, 0.077, 0.01] }), su('kiai', { y: 0.98, z: -0.03, bx: -0.1, tx: 0.78, hx: 0.3, R: [-0.17, 0.86, 0.3], L: [0.17, 0.86, 0.3], f: [0.08, 0.077, 0.03], g: [-0.08, 0.077, 0.0] })],
    // Can can: ginocchio, calcio, ginocchio, calcio, e nel finale sulle punte a braccia alte
    lorenza: [su('lorenza', { y: 0.93, R: [-0.23, 1.02, -0.03], L: [0.23, 1.02, -0.03], f: [0.08, 0.077, 0.02], g: [-0.06, 0.6, 0.26], pr: 0.6 }), su('lorenza', { y: 0.94, tx: -0.12, R: [-0.23, 1.02, -0.03], L: [0.23, 1.02, -0.03], f: [0.08, 0.077, 0.0], g: [-0.06, 1.12, 0.72], pr: 1.0 }),
      su('lorenza', { y: 0.93, R: [-0.23, 1.02, -0.03], L: [0.23, 1.02, -0.03], g: [-0.08, 0.077, 0.02], f: [0.06, 0.6, 0.26], pl: 0.6 }), su('lorenza', { y: 0.94, tx: -0.12, R: [-0.23, 1.02, -0.03], L: [0.23, 1.02, -0.03], g: [-0.08, 0.077, 0.0], f: [0.06, 1.12, 0.72], pl: 1.0 }), A.lorenza.vince],
    // La lancetta: braccia come le lancette, poi l'ombrello aperto sopra la testa
    genos: [su('genos', { y: 0.93, tx: -0.14, ty: 0, hx: -0.55, hy: 0, R: [-0.12, 1.98, 0.08], a: 0, b: 0, L: [0.42, 1.16, 0.1], f: [0.19, 0.077, 0.08], g: [-0.19, 0.077, -0.06] }),
      su('genos', { y: 0.9, tx: -0.2, ty: 0, hx: -0.5, hy: 0, R: [-0.14, 1.95, 0.06], a: 0, b: 0, L: [0.62, 1.34, 0.04], f: [0.24, 0.077, 0.08], g: [-0.24, 0.077, -0.06] }),
      su('genos', { y: 0.76, tx: 0.42, ty: 0, hx: 0.42, hy: 0, R: [-0.36, 1.02, 0.24], a: 150 * G, b: -8 * G, L: [0.3, 0.8, 0.26], f: [0.19, 0.077, 0.1], g: [-0.19, 0.077, -0.06] }),
      su('genos', { y: 0.885, tx: 0.17, ty: 0.08, tz: -0.07, bx: -0.05, hx: 0.04, hy: 0, R: [-0.34, 0.9, 0.24], a: 178 * G, b: -3 * G, L: [0.31, 0.95, 0.06], f: [0.15, 0.077, 0.07], g: [-0.13, 0.077, -0.03] }),
      su('genos', { y: 0.76, tx: -0.1, ty: 0, hx: 0.05, hy: 0, R: [-0.34, 0.86, -0.3], a: 200 * G, b: -8 * G, L: [0.05, 1.2, 0.27], f: [0.2, 0.077, 0.42], g: [-0.2, 0.077, -0.42] }),
      su('genos', { y: 0.98, tx: -0.2, ty: 0, hx: -0.25, hy: 0, R: [-0.52, 1.5, -0.1], a: 20 * G, b: -50 * G, L: [0.05, 1.3, 0.27], f: [0.16, 0.3, -0.24], g: [-0.16, 0.42, 0.2], pl: 0.5, pr: 0.5 })],
    herzeg: [su('herzeg', { tx: -0.1, R: [-0.42, 1.66, 0.12], a: 4 * G, b: -8 * G, L: [0.24, 1.02, -0.05], f: [0.24, 0.077, 0.03], g: [-0.2, 0.077, -0.02] }), su('herzeg', { tx: -0.08, R: [-0.42, 1.62, 0.12], a: 4 * G, b: 6 * G, L: [0.24, 1.02, -0.05], f: [0.0, 0.077, 0.14], g: [0.02, 0.077, -0.08] }),
      su('herzeg', { tx: -0.12, R: [-0.42, 1.7, 0.12], a: 4 * G, b: -4 * G, L: [0.24, 1.02, -0.05], f: [0.13, 0.42, 0.24], g: [-0.1, 0.077, -0.02], pl: 0.4 }), su('herzeg', { y: 0.84, tx: -0.16, hx: -0.16, R: [-0.44, 1.74, 0.12], a: 2 * G, b: -6 * G, L: [0.07, 1.34, 0.19], f: [0.25, 0.077, 0.14], g: [-0.24, 0.077, -0.1] })],
    // Il robot: gomiti ad angolo retto; 4 = inceppato, 5 = botta in testa
    johan: [su('johan', { R: [-0.47, 1.62, 0.1], L: [0.47, 1.04, 0.1], hy: 0.5 }), su('johan', { R: [-0.47, 1.04, 0.1], L: [0.47, 1.62, 0.1], hy: -0.5 }), su('johan', { ty: 0.4, R: [-0.24, 1.2, 0.42], L: [0.24, 1.2, 0.42], hy: 0 }), su('johan', { ty: -0.4, R: [-0.24, 1.2, 0.42], L: [0.47, 1.62, 0.1], hy: 0.3 }),
      su('johan', { y: 0.9, tx: 0.34, tz: 0.12, hx: 0.3, hy: 0.45, R: [-0.36, 0.95, 0.2], L: [0.36, 0.95, 0.2] }), su('johan', { tx: 0.1, tz: 0.05, hx: 0.1, hy: 0.2, R: [-0.17, 1.72, 0.1], L: [0.36, 0.95, 0.16] }),
      su('johan', { y: 0.94, tx: -0.04, hx: -0.08, R: [-0.2, 1.24, 0.42], L: [0.47, 1.62, 0.1] })],
    // La passerella: le due pose da diva, poi il bacio
    cappels: [null, null, su('cappels', { bz: 0.24, tz: -0.2, hx: 0.05, R: [-0.21, 0.98, -0.02], L: [0.03, 1.5, 0.2], f: [0.18, 0.077, 0.1], g: [-0.02, 0.077, -0.04], pl: 0.3 }), su('cappels', { bz: 0.28, tx: 0.06, tz: -0.24, hx: -0.08, hy: 0.1, R: [-0.21, 0.98, -0.02], L: [0.3, 1.5, 0.52], f: [0.2, 0.077, 0.12], g: [0.0, 0.077, -0.04], pl: 0.35 })],
    // Dirty painting: la spada per dama. 2 = casque', 3 = firma in aria
    ricky: [su('ricky', { R: [-0.13, 1.1, 0.36], a: 0, b: 0, L: [0.12, 1.46, 0.38], f: [0.17, 0.077, 0.12], g: [-0.13, 0.077, -0.06] }), su('ricky', { R: [-0.13, 1.1, 0.36], a: 0, b: 0, L: [0.12, 1.46, 0.38], f: [0.1, 0.077, -0.06], g: [-0.19, 0.077, 0.12] }),
      su('ricky', { y: 0.8, tx: 0.42, ty: -0.35, tz: -0.1, hx: 0.1, R: [0.02, 0.98, 0.46], a: 22 * G, b: 62 * G, L: [0.4, 1.2, 0.42], f: [0.32, 0.077, 0.22], g: [-0.24, 0.077, -0.12] }),
      su('ricky', { tx: -0.02, ty: 0.12, R: [-0.24, 1.4, 0.42], a: 34 * G, b: -4 * G, L: [0.235, 1.0, -0.05] })],
    // Unghie al cielo: onda di braccia, mani attorno al viso, colpo di capelli
    emma: [su('emma', { bz: 0.18, tz: -0.12, L: [0.4, 1.78, 0.1], R: [-0.42, 1.2, 0.16] }), su('emma', { bz: -0.18, tz: 0.12, L: [0.42, 1.2, 0.16], R: [-0.4, 1.78, 0.1] }), su('emma', { tx: 0.04, L: [0.26, 1.5, 0.24], R: [-0.26, 1.5, 0.24] }), su('emma', { y: 0.84, tx: 0.5, hx: 0.55, L: [0.24, 1.05, 0.22], R: [-0.24, 1.05, 0.22] }),
      su('emma', { bz: 0.2, tx: -0.2, tz: -0.14, hx: -0.3, hy: 0.25, L: [0.22, 1.04, -0.05], R: [-0.32, 1.72, 0.06], f: [0.17, 0.077, 0.1], g: [-0.05, 0.077, -0.04] })],
    arbi: [su('arbi', { y: 0.88, L: [0.42, 1.56, 0.14], R: [-0.42, 1.2, 0.14], f: [0.17, 0.077, 0.05], g: [-0.17, 0.077, -0.02] }), su('arbi', { y: 0.88, L: [0.42, 1.2, 0.14], R: [-0.42, 1.56, 0.14], f: [0.17, 0.077, 0.05], g: [-0.17, 0.077, -0.02] }), su('arbi', { y: 0.9, tx: -0.1, L: [0.5, 1.7, 0.1], R: [-0.5, 1.7, 0.1], f: [0.2, 0.077, 0.05], g: [-0.2, 0.077, -0.02] })],
    // La Patatrakasa: 0-1 da sobrio, 2-3 un po' sciolto, 4-5 scatenato, 6 quasi cade
    patryk: [su('patryk', { y: 0.9, tx: 0.14, hx: 0.2, L: [0.12, 1.12, 0.24], R: [-0.14, 1.1, 0.24], a: 14 * G, b: -4 * G, f: [0.14, 0.077, 0.04], g: [-0.06, 0.077, -0.02] }), su('patryk', { y: 0.9, tx: 0.14, hx: 0.2, L: [0.14, 1.1, 0.24], R: [-0.12, 1.12, 0.24], a: 14 * G, b: -4 * G, f: [0.06, 0.077, 0.04], g: [-0.14, 0.077, -0.02] }),
      su('patryk', { tz: 0.1, L: [0.34, 1.12, 0.26], R: [-0.34, 1.5, 0.24], a: 8 * G, b: -14 * G, f: [0.18, 0.077, 0.06], g: [-0.12, 0.077, -0.02] }), su('patryk', { tz: -0.1, L: [0.34, 1.5, 0.24], R: [-0.34, 1.14, 0.28], a: 20 * G, b: -14 * G, f: [0.12, 0.077, 0.06], g: [-0.18, 0.077, -0.02] }),
      su('patryk', { y: 0.88, tx: -0.14, tz: 0.18, hx: -0.2, L: [0.5, 1.3, 0.16], R: [-0.36, 1.84, 0.12], a: 4 * G, b: -12 * G, f: [0.22, 0.24, 0.16], g: [-0.12, 0.077, -0.04] }), su('patryk', { y: 0.88, tx: -0.1, tz: -0.2, hx: -0.16, L: [0.38, 1.82, 0.12], R: [-0.5, 1.4, 0.2], a: 20 * G, b: -40 * G, f: [0.12, 0.077, 0.04], g: [-0.22, 0.24, 0.12] }),
      su('patryk', { y: 0.8, bx: 0.12, tx: -0.34, tz: -0.3, hx: -0.1, L: [0.62, 1.5, 0.1], R: [-0.6, 1.56, 0.16], a: 10 * G, b: -40 * G, f: [0.3, 0.3, 0.2], g: [-0.02, 0.077, -0.06] })],
    // Il minimalista: fermo, mulinello col telescopio, di nuovo fermo
    von: [su('von', { y: 0.945, tx: -0.03, L: [0.215, 0.95, -0.03], R: [-0.32, 0.96, 0.12], a: 164 * G, b: -8 * G }), su('von', { y: 0.945, tx: -0.03, hy: -0.25, L: [0.215, 0.95, -0.03], R: [-0.5, 1.3, 0.24], a: 0, b: 0 }), su('von', { y: 0.945, tx: -0.05, hx: -0.06, hy: 0.15, L: [0.215, 0.95, -0.03], R: [-0.26, 1.34, 0.2], a: -42 * G, b: -4 * G })]
  };
  balli.cappels[0] = speciali.diva0; balli.cappels[1] = speciali.diva1;
  // Herzeg senza bandiera combatte a mani nude
  const nudo = { guardia: g('herzeg', { L: [0.12, 1.38, 0.38], R: [-0.14, 1.32, 0.27], a: 0 }), colpi: colpi.pugni('herzeg'), parata: g('herzeg', { y: 0.82, R: [-0.03, 1.62, 0.36], L: [0.1, 1.24, 0.3], tx: 0.18, ty: 0.12, hx: 0.3, hy: -0.1 }) };
  // Vellacci (il costume di Cappels) combatte a mani nude: ogni posa con la canna ha la sua gemella di arti marziali
  const vella = (function () {
    const gu = g('cappels', { y: 0.845, z: 0.03, tx: 0.08, ty: -0.62, hx: 0.05, hy: 0.52, a: 0, b: 0, L: [0.09, 1.4, 0.44], R: [-0.13, 1.3, 0.24], f: [0.12, 0.077, 0.32], g: [-0.14, 0.077, -0.3] }), v = function (o) { return fai(Object.assign({ y: 0.845, z: 0.03, tx: 0.08, ty: -0.62, hx: 0.05, hy: 0.52, L: [0.09, 1.4, 0.44], R: [-0.13, 1.3, 0.24], f: [0.12, 0.077, 0.32], g: [-0.14, 0.077, -0.3] }, o)); };
    const giu = { f: [0.13, 0.077, 0.44], g: [-0.14, 0.077, -0.33], y: 0.825, z: 0.08 }, m = new Map(), cp = C.cappels, a = A.cappels, k = A.kiai, conserte = v({ y: 0.91, z: 0, tx: -0.03, ty: 0.12, hx: 0.07, hy: 0.22, L: [0.05, 1.0, 0.31], R: [-0.05, 1.01, 0.32], f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.06] }), polso = v({ y: 0.905, z: 0, tx: 0.03, ty: 0.05, hx: 0.24, hy: 0.12, L: [0.05, 1.18, 0.33], R: [-0.07, 1.2, 0.35], f: [0.14, 0.077, 0.09], g: [-0.14, 0.077, -0.07] });
    m.set(guardia.cappels, gu); m.set(parata.cappels, v({ y: 0.8, z: 0, L: [0.07, 1.56, 0.34], R: [-0.09, 1.4, 0.37], tx: 0.12, ty: -0.05, hx: 0.24, hy: 0.05 }));
    // diretto, gomitata che gira col busto, calcio laterale al viso
    m.set(cp[0][0], v({ R: [-0.22, 1.24, 0.02], ty: -0.85 })); m.set(cp[0][1], v(Object.assign({ R: [-0.01, 1.44, 0.76], L: [0.13, 1.34, 0.22], ty: 0.5, tx: 0.16, hy: -0.35, pr: -0.45 }, giu)));
    m.set(cp[1][0], v({ L: [0.28, 1.3, 0.04], R: [-0.1, 1.36, 0.34], ty: 0.55, hy: -0.4 })); m.set(cp[1][1], v(Object.assign({ L: [-0.14, 1.47, 0.32], R: [-0.17, 1.22, 0.16], ty: -1.0, tx: 0.16, hy: 0.7 }, giu, { z: 0.18 })));
    m.set(cp[2][0], v({ y: 0.94, z: 0.04, tx: 0.02, ty: -0.2, hy: 0.2, L: [0.14, 1.36, 0.36], R: [-0.2, 1.2, 0.22], f: [0.07, 0.077, 0], g: [-0.1, 0.72, 0.28], pr: 0.35 })); m.set(cp[2][1], v({ y: 0.965, z: 0.05, bx: -0.3, tx: -0.2, ty: 0.1, hx: 0.26, hy: -0.02, L: [0.24, 1.26, 0.22], R: [-0.36, 1.1, -0.04], f: [0.07, 0.077, -0.04], g: [-0.04, 1.34, 0.86], pr: 0.8 }));
    // Extrabeat: pugni a catena
    m.set(speciali.extra0, v(Object.assign({ R: [-0.03, 1.4, 0.72], L: [0.08, 1.3, 0.28], ty: 0.35, tx: 0.16, hy: -0.2 }, giu))); m.set(speciali.extra1, v(Object.assign({ L: [0.03, 1.42, 0.72], R: [-0.08, 1.3, 0.28], ty: -0.6, tx: 0.16, hy: 0.45 }, giu)));
    m.set(speciali.ambraC, gu); m.set(a.vince, conserte); ['carica', 'calcia', 'volante', 'spazza0', 'spazza1'].forEach(function (n) { m.set(a[n], k[n]); });
    m.set(ritratti.cappels, v({ y: 0.91, z: 0, tx: -0.03, ty: 0.12, hx: 0.07, hy: -0.3, L: [0.05, 1.0, 0.31], R: [-0.05, 1.01, 0.32], f: [0.14, 0.077, 0.07], g: [-0.14, 0.077, -0.06] })); mostra.cappels = [conserte, polso]; // il fumogeno: lo stacca dalla cintura, lo mostra, strappa l'anello coi denti, lo lancia
    const piedi = { f: [0.14, 0.077, 0.12], g: [-0.15, 0.077, -0.12] }, fz = function (o) { return v(Object.assign({ y: 0.9, z: 0, ty: 0, L: [0.24, 1.04, 0.12] }, piedi, o)); };
    const fumo = [fz({ tx: 0.1, hx: 0.3, hy: -0.2, R: [-0.24, 1.0, 0.2] }), fz({ tx: 0, hx: 0.08, hy: -0.05, R: [-0.13, 1.36, 0.4] }), fz({ tx: 0.04, hx: 0.16, hy: 0, R: [-0.035, 1.4, 0.24] }), fz({ tx: -0.05, ty: -0.25, hx: -0.1, hy: 0.25, R: [-0.34, 1.2, 0.36], a: 10 * G, b: -10 * G }),
      fz({ y: 0.86, tx: -0.04, ty: -0.85, hx: 0, hy: 0.75, R: [-0.34, 1.02, -0.3], L: [0.16, 1.24, 0.4], a: -20 * G, f: [0.13, 0.077, 0.3], g: [-0.14, 0.077, -0.24] }), fz({ y: 0.85, tx: 0.22, ty: 0.45, hx: 0, hy: -0.3, R: [-0.08, 1.24, 0.68], L: [0.3, 1.0, -0.04], f: [0.13, 0.077, 0.38], g: [-0.14, 0.077, -0.3] })];
    return { pose: m, conserte: conserte, polso: polso, fumo: fumo };
  })();
  // White Panther (il costume della Patatrakasa): pugni e calci al posto della bottiglia, sempre piu' sciolti
  const pantera = (function () {
    const v = function (o) { return g('patryk', Object.assign({ z: 0.02, tx: 0.08, a: 0, b: 0 }, o)); }, giu = { f: [0.13, 0.077, 0.44], g: [-0.14, 0.077, -0.33], y: 0.825, z: 0.08 }, m = new Map(), c = C.patryk, a = A.patryk, k = A.kiai;
    const eroe = v({ y: 0.91, z: 0, tx: -0.06, ty: 0.1, hx: 0.02, hy: 0.15, L: [0.27, 1.02, 0.1], R: [-0.27, 1.02, 0.1], f: [0.16, 0.077, 0.07], g: [-0.16, 0.077, -0.05] });
    m.set(guardia.patryk, v({ y: 0.85, ty: -0.55, hx: 0.08, hy: 0.45, L: [0.08, 1.38, 0.4], R: [-0.13, 1.26, 0.24], f: [0.12, 0.077, 0.28], g: [-0.13, 0.077, -0.26] }));
    // diretto, gancio, calcio girato
    m.set(c[0][0], v({ R: [-0.22, 1.24, 0.02], ty: -0.8 })); m.set(c[0][1], v(Object.assign({ R: [-0.01, 1.42, 0.75], L: [0.14, 1.3, 0.2], ty: 0.5, tx: 0.16, hy: -0.35, pr: -0.45 }, giu)));
    m.set(c[1][0], v({ L: [0.4, 1.34, 0.06], ty: 0.6, hy: -0.4 })); m.set(c[1][1], v(Object.assign({ L: [-0.02, 1.46, 0.62], R: [-0.18, 1.22, 0.16], ty: -0.75, tx: 0.12, hy: 0.6 }, giu)));
    const su0 = v({ y: 0.93, z: 0.04, ty: 0.1, hy: 0, L: [0.16, 1.34, 0.32], R: [-0.24, 1.18, 0.18], f: [0.07, 0.077, 0], g: [-0.22, 0.7, 0.2], pr: 0.35 }), su1 = v({ y: 0.965, z: 0.05, bx: -0.26, tx: -0.24, ty: 0.45, hx: 0.26, hy: -0.35, L: [0.3, 1.24, 0.1], R: [-0.4, 1.08, -0.02], f: [0.07, 0.077, -0.04], g: [-0.02, 1.32, 0.85], pr: 0.75 });
    m.set(c[2][0], su0); m.set(c[2][1], su1); m.set(sventole[2][0], su0); m.set(sventole[2][1], v({ y: 0.985, z: 0.06, bx: -0.34, tx: -0.42, ty: 0.55, tz: -0.12, hx: 0.36, hy: -0.4, L: [0.46, 1.36, 0.08], R: [-0.5, 1.2, -0.1], f: [0.08, 0.077, -0.05], g: [0.02, 1.42, 0.84], pr: 0.8 }));
    ['carica', 'calcia', 'volante', 'spazza0', 'spazza1'].forEach(function (n) { m.set(a[n], k[n]); }); m.set(brillo[0].ritr, eroe); m.set(mostra.patryk[0], eroe);
    return { pose: m };
  })();
  // Chrome (il costume di Peter): l'arco lo tiene la destra tesa, la sinistra tende la corda
  const cromo = (function () { const c = function (o) { return g('peter', Object.assign({ y: 0.87, z: 0, tx: 0.02, ty: 0.75, hx: 0.02, hy: -0.7, a: 0, b: 0, R: [-0.08, 1.46, 0.6], f: [0.13, 0.077, 0.26], g: [-0.14, 0.077, -0.26] }, o)); };
    return { incocca: c({ R: [-0.12, 1.3, 0.48], L: [0.1, 1.26, 0.36], ty: 0.3, hy: -0.2 }), tende: c({ L: [0.05, 1.47, 0.04] }), scocca: c({ L: [0.26, 1.4, -0.14], ty: 0.85 }), ritratto: g('peter', { y: 0.92, ty: -0.12, tx: 0, hy: 0.1, hx: 0, L: [0.29, 0.98, 0.07], R: [-0.36, 1.12, 0.26], a: 0, b: 0, f: [0.13, 0.077, 0.08], g: [-0.13, 0.077, -0.05] }) }; })();
  return { cromo: cromo, pantera: pantera, vella: vella, balli: balli, mostra: mostra, brillo: brillo, nudo: nudo, ritratti: ritratti, N: N, K: K, guardia: guardia, colpi: C, parata: parata, altre: A, speciali: speciali };
})();
