// ===== SUONI: tutto generato al momento, tranne la canzone del panino. Le voci vere si aggiungono in SB.voci. =====
SB.suoni = (function () {
  let finaleS = null, presaS = null;
  let C = null, uscita, basso, muto = false, canzone = null, fonte = null, giro = null, passo = 0, prossimo = 0, attenua;
  try { muto = localStorage.getItem('uef.muto') === '1'; } catch (e) {}
  // ---------- accensione: i browser fanno suonare solo dopo un tocco ----------
  // iPhone in silenzioso: il gioco si dichiara "riproduzione", come un video, e tiene acceso un lettore muto (serve ai modelli piu' vecchi)
  let guida = null; const mela = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1);
  function sessione(si) { try { if (navigator.audioSession) navigator.audioSession.type = si ? 'playback' : 'auto'; } catch (e) {} }
  function muta0() { const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = function (o, t) { for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); }; w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); let t = ''; for (let i = 0; i < b.length; i++) t += String.fromCharCode(b[i]); return 'data:audio/wav;base64,' + btoa(t); }
  function sblocca() { if (muto || document.hidden) return; sessione(true); if (C && C.state !== 'running') C.resume(); if (!mela) return;
    if (!guida) { guida = document.createElement('audio'); guida.loop = true; guida.setAttribute('playsinline', ''); guida.setAttribute('x-webkit-airplay', 'deny'); guida.src = muta0(); }
    if (guida.paused) { const p = guida.play(); if (p && p.catch) p.catch(function () {}); } }
  function molla() { if (guida) guida.pause(); }
  ['touchend', 'pointerup', 'click', 'keydown'].forEach(function (e) { document.addEventListener(e, sblocca, true); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) molla(); else sblocca(); });
  function avvia() {
    if (!muto) sessione(true);
    if (C) { if (C.state !== 'running') C.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    C = new A(); const cp = C.createDynamicsCompressor(); cp.connect(C.destination); finaleS = cp; uscita = C.createGain(); uscita.gain.value = muto ? 0 : 0.8; uscita.connect(cp); basso = C.createGain(); basso.gain.value = 0.32; basso.connect(uscita);
    const n = C.sampleRate, b = C.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; rumoreB = b;
    byteDi(SB.tema.file).then(function (u) { if (u) { temaU = u; apriTema(); } }); if (chieste.length) preparaVoci(chieste); voci('scelta'); voci('menu'); voci('menu2');
  }
  // ---------- scaricare e aprire i file ----------
  // tutto quello che pesa sta in file accanto alla pagina e si scarica solo quando serve (una volta sola)
  const presi = {}, chieste = [];
  function byteDi(f) { const q = SB.pacchi && SB.pacchi[f]; if (q) return byteDi(q[0]).then(function (u) { return u && u.slice(q[1], q[1] + q[2]); }); return presi[f] || (presi[f] = fetch(f).then(function (r) { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(function () { delete presi[f]; return null; })); }
  // ogni registrazione viene portata allo stesso volume quando si apre; un limitatore che guarda avanti di 4 ms tiene i picchi sotto 0.95
  function livella(b, g) {
    if (!g) return b; const n = b.length, W = Math.max(1, Math.round(b.sampleRate * 0.004)), blocchi = Math.ceil(n / W) + 2, p = new Float32Array(blocchi);
    for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const a = Math.abs(d[i]) * g, j = (i / W | 0) + 1; if (a > p[j]) p[j] = a; } }
    const r = new Float32Array(blocchi).fill(1); let e = 1; for (let j = 0; j < blocchi; j++) { const m = Math.max(p[j], j ? p[j - 1] : 0, j + 1 < blocchi ? p[j + 1] : 0), t = m > 0.95 ? 0.95 / m : 1; e = t < e ? t : Math.min(t, e + 0.06); r[j] = e; }
    for (let j = blocchi - 2; j >= 0; j--) r[j] = Math.min(r[j], r[j + 1] + 0.35);
    for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const x = i / W + 0.5, j = x | 0, f = x - j; d[i] = Math.max(-0.99, Math.min(0.99, d[i] * g * (r[j] + (r[j + 1] - r[j]) * f))); } }
    return b;
  }
  const inArrivo = {};
  function prendi(id, q) { const k = id + '-' + q; if (pronte[k]) return Promise.resolve(); if (!C) return Promise.resolve(); return inArrivo[k] || (inArrivo[k] = byteDi(SB.voci[id][q]).then(function (u) { return u && new Promise(function (ok) { C.decodeAudioData(u.slice(0), function (b) { pronte[k] = livella(b, SB.livelli && SB.livelli[SB.voci[id][q]]); delete presi[SB.voci[id][q]]; ok(); }, ok); }); }).then(function () { delete inArrivo[k]; })); }
  function voci(q) { return Promise.all(Object.keys(SB.voci || {}).filter(function (id) { return SB.voci[id][q]; }).map(function (id) { return prendi(id, q); })); }
  // le voci dei due che stanno per combattere (e la canzone del panino, se c'e' Cappels)
  const ALTRUI = [['patryk', 'coltellino'], ['genos', 'speciale'], ['kevin', 'speciale'], ['peter', 'speciale'], ['peter', 'sparo'], ['emma', 'speciale'], ['ricky', 'speciale'], ['lorenza', 'quante'], ['cappels', 'speciale'], ['johan', 'drone'], ['herzeg', 'speciale'], ['kiai', 'rima'], ['kiai', 'stonata']];      // le voci che Etapo ruba con l'Onniscenza
  function preparaVoci(ids) { if (!C) { ids.forEach(function (i) { if (chieste.indexOf(i) < 0) chieste.push(i); }); return Promise.resolve(); } const L = []; ids.forEach(function (id) { Object.keys(SB.voci[id] || {}).forEach(function (q) { L.push(prendi(id, q)); }); }); if (ids.indexOf('etapo') >= 0) ALTRUI.forEach(function (z) { if (SB.voci[z[0]] && SB.voci[z[0]][z[1]]) L.push(prendi(z[0], z[1])); }); if (ids.indexOf('cappels') >= 0 && !canzone) L.push(byteDi(SB.canzone).then(function (u) { return u && new Promise(function (ok) { C.decodeAudioData(u.slice(0), function (x) { canzone = x; ok(); }, ok); }); })); return Promise.race([Promise.all(L), new Promise(function (ok) { setTimeout(ok, 9000); })]); }
  // ---------- effetti: suoni fatti al momento con toni e rumore ----------
  let rumoreB = null;
  function tono(f0, f1, d, v, tipo, q, dest) { const t = C.currentTime + (q || 0), o = C.createOscillator(), g = C.createGain(); o.type = tipo || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(dest || uscita); o.start(t); o.stop(t + d + 0.02); }
  function rumore(f0, f1, d, v, tipo, q, dest, ris) { const t = C.currentTime + (q || 0), s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(); s.buffer = rumoreB; s.loop = true; f.type = tipo || 'bandpass'; f.Q.value = ris || 1; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.001, t + d); s.connect(f); f.connect(g); g.connect(dest || uscita); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02); }
  const VOCE = { genos: 118, herzeg: 78, johan: 150, cappels: 132, ricky: 124, emma: 215, arbi: 138, patryk: 126, von: 108, lorenza: 285, kiai: 132, peter: 112, kevin: 120, etapo: 104, mubarak: 88, victor: 122 };
  // finche' non ci sono le registrazioni: un borbottio con il tono di ognuno
  function borbotta(id, d) { let t = 0; while (t < d) { const f = VOCE[id] * (0.85 + Math.random() * 0.5), l = 0.06 + Math.random() * 0.06, q = C.currentTime + t, o = C.createOscillator(), b = C.createBiquadFilter(), g = C.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, q); o.frequency.linearRampToValueAtTime(f * 0.88, q + l); b.type = 'bandpass'; b.Q.value = 4; b.frequency.value = 450 + Math.random() * 1500; g.gain.setValueAtTime(0.0001, q); g.gain.linearRampToValueAtTime(0.5, q + 0.012); g.gain.linearRampToValueAtTime(0.0001, q + l); o.connect(b); b.connect(g); g.connect(uscita); o.start(q); o.stop(q + l + 0.02); t += l + 0.025 + Math.random() * 0.03; } }
  const S = {
    fendente: function () { rumore(700, 2600, 0.13, 0.22, 'bandpass'); },
    colpo: function () { tono(170, 48, 0.16, 0.8); rumore(1800, 300, 0.09, 0.6, 'lowpass'); },
    forte: function () { tono(150, 34, 0.38, 1); rumore(2600, 160, 0.24, 0.8, 'lowpass'); },
    parata: function () { rumore(3200, 1500, 0.09, 0.4, 'bandpass', 0, null, 5); tono(520, 300, 0.09, 0.25, 'triangle'); },
    lama: function () { rumore(5200, 2200, 0.05, 0.35, 'highpass'); tono(130, 60, 0.07, 0.5); },
    laser: function () { tono(1900, 240, 0.2, 0.22, 'sawtooth'); },
    raggio: function () { tono(320, 900, 0.22, 0.2, 'square'); tono(640, 1800, 0.2, 0.12, 'sawtooth'); },
    // Victor: scatola, banconote, registratore di cassa, slot
    scatolaV: function () { rumore(1800, 900, 0.1, 0.4, 'bandpass'); [784, 988, 1175].forEach(function (f, i) { tono(f, f, 0.16, 0.1, 'triangle', 0.14 + i * 0.06); }); },
    bancV: function (n) { rumore(3200 + (n || 0) * 260, 6200, 0.07, 0.5, 'bandpass', 0, null, 1.4); rumore(5200, 2600, 0.06, 0.35, 'highpass', 0.05); },
    cassaV: function () { rumore(1500, 500, 0.06, 0.7, 'lowpass'); tono(1760, 1750, 0.5, 0.24, 'triangle', 0.07); tono(2637, 2630, 0.55, 0.16, 'triangle', 0.07); for (let i = 0; i < 7; i++) tono(2900 + (i * 613) % 1500, 2700, 0.06, 0.09, 'triangle', 0.16 + i * 0.045); },
    slotV: function () { tono(150, 90, 0.12, 0.6); rumore(1600, 600, 0.09, 0.6, 'bandpass'); for (let i = 0; i < 24; i++) { const q = 0.12 + i * 0.062; tono(620 + (i % 4) * 130, 600 + (i % 4) * 130, 0.035, 0.12, 'square', q); rumore(2400, 1600, 0.02, 0.2, 'bandpass', q + 0.03); } },
    rulloV: function (n) { tono(210, 80, 0.11, 0.8); rumore(2200, 500, 0.07, 0.7, 'lowpass'); tono(660 + n * 165, 660 + n * 165, 0.16, 0.2, 'square', 0.02); },
    jackpotV: function () { for (let i = 0; i < 16; i++) tono([1047, 1319, 1568, 2093][i % 4], [1047, 1319, 1568, 2093][i % 4], 0.09, 0.17, 'square', i * 0.075); for (let i = 0; i < 30; i++) tono(2300 + (i * 733) % 2200, 2200, 0.06, 0.09, 'triangle', 0.1 + i * 0.045); rumore(6000, 9000, 1.2, 0.16, 'highpass'); },
    persoV: function () { [392, 370, 349, 294].forEach(function (f, i) { tono(f, i === 3 ? f * 0.8 : f, i === 3 ? 0.55 : 0.17, 0.26, 'sawtooth', 0.3 + i * 0.19); }); },
    scriveV: function () { for (let i = 0; i < 9; i++) rumore(3600 + (i % 3) * 700, 2700, 0.055, 0.3, 'bandpass', i * 0.075, null, 3); },
    pacca9: function () { rumore(1500, 400, 0.08, 0.8, 'lowpass'); tono(180, 90, 0.08, 0.5); rumore(4200, 2600, 0.12, 0.2, 'highpass', 0.05); },
    zittoV: function () { rumore(5200, 6400, 0.42, 0.34, 'bandpass', 0.05, null, 1.2); },
    puntaV: function () { tono(1250, 1500, 0.06, 0.1, 'sine'); rumore(700, 350, 0.06, 0.35, 'lowpass'); },
    // la luce di Etapo: cori di seni accordati, soffi e botte profonde
    // Mubarak: sussurri, tasche, accendino, il demone, l'ombra
    ziziM: function () { for (let i = 0; i < 6; i++) { const q = i * 0.3; rumore(6200 + (i % 2) * 900, 4300, 0.17, 0.42, 'bandpass', q, null, 6); tono(210 - i * 6, 330 - i * 5, 0.15, 0.2, 'sawtooth', q + 0.02); tono(105, 98, 0.24, 0.24, 'sine', q); } },
    rubaM: function () { rumore(900, 5200, 0.24, 0.6, 'bandpass', 0, null, 2); tono(170, 60, 0.4, 0.5); rumore(3000, 700, 0.12, 0.6, 'bandpass', 0.24); },
    frugaM: function () { for (let i = 0; i < 7; i++) rumore(1500 + (i * 517) % 1300, 800, 0.08, 0.5, 'bandpass', i * 0.155); [0.3, 0.62, 0.95].forEach(function (q, i) { tono(2500 + i * 330, 2350, 0.09, 0.13, 'triangle', q); tono(3300, 3150, 0.07, 0.09, 'triangle', q + 0.03); }); },
    accendeM: function () { [0.18, 0.4].forEach(function (q) { rumore(5200, 7600, 0.05, 0.6, 'bandpass', q); }); rumore(900, 1900, 0.4, 0.32, 'bandpass', 0.44); },
    tiroM: function () { rumore(2600, 4200, 0.22, 0.3, 'bandpass', 0, null, 1.2); rumore(1500, 500, 0.34, 0.26, 'lowpass', 0.28); },
    demoneM: function () { tono(92, 30, 1.25, 1, 'sawtooth'); tono(61, 24, 1.3, 0.9); tono(138, 47, 1.0, 0.45, 'square', 0.05); rumore(520, 130, 1.2, 0.85, 'bandpass', 0, null, 1.6); rumore(1700, 380, 0.8, 0.4, 'bandpass', 0.05, null, 2.4); },
    morsoM: function () { tono(190, 30, 0.36, 1); rumore(2600, 300, 0.14, 1, 'lowpass'); rumore(4200, 1200, 0.07, 0.7, 'bandpass', 0.02); [0.05, 0.09, 0.15].forEach(function (q) { rumore(1900, 700, 0.05, 0.6, 'bandpass', q); }); },
    masticaM: function () { rumore(1300, 300, 0.12, 0.9, 'lowpass'); tono(120, 48, 0.16, 0.6); rumore(2700, 1200, 0.05, 0.5, 'bandpass', 0.05); },
    ombraM: function () { tono(58, 112, 0.9, 0.6, 'sawtooth'); rumore(240, 900, 0.9, 0.5, 'bandpass', 0, null, 3); },
    afferraM: function () { [0, 0.07, 0.13, 0.19].forEach(function (q) { rumore(1300, 420, 0.07, 0.7, 'lowpass', q); tono(150, 70, 0.08, 0.5, 'sine', q); }); },
    strattoneM: function () { tono(160, 40, 0.34, 0.9); rumore(700, 170, 0.36, 0.7, 'lowpass'); tono(330, 520, 0.16, 0.16, 'triangle', 0.02); },
    chiudeM: function () { tono(240, 34, 0.42, 1); rumore(1800, 160, 0.3, 0.7, 'lowpass'); },
    scarpaM: function () { tono(180, 620, 0.12, 0.6, 'sine'); rumore(900, 2400, 0.08, 0.5, 'bandpass'); [0.92, 1.22].forEach(function (q, i) { tono(190, 90, 0.09, 0.6 - i * 0.3, 'sine', q); rumore(1500, 500, 0.05, 0.6 - i * 0.3, 'bandpass', q); }); },
    evocaE: function () { [262, 330, 392, 523, 659].forEach(function (f, i) { tono(f * 0.5, f, 0.62, 0.1, 'triangle', i * 0.05); tono(f * 2.01, f * 2, 0.5, 0.04, 'sine', 0.1 + i * 0.05); }); rumore(500, 7000, 0.6, 0.22, 'bandpass', 0, null, 1.4); },
    asciaE: function () { tono(150, 26, 0.75, 1); rumore(5200, 160, 0.4, 0.8, 'lowpass'); [1046, 1318, 1568, 2093].forEach(function (f, i) { tono(f, f * 0.99, 0.9, 0.09, 'triangle', 0.02 + i * 0.02); }); rumore(9000, 4000, 0.5, 0.25, 'highpass', 0.03); },
    segnoE: function () { tono(196, 392, 1.2, 0.14, 'triangle'); tono(294, 588, 1.2, 0.11, 'triangle', 0.08); tono(98, 130, 1.3, 0.3); rumore(300, 5200, 1.35, 0.2, 'bandpass', 0, null, 2); for (let i = 0; i < 6; i++) tono(1568, 1560, 0.08, 0.1, 'sine', 0.35 + i * (0.19 - i * 0.012)); },
    colonnaE: function () { tono(110, 24, 1.3, 1); tono(55, 41, 1.4, 0.7, 'sawtooth'); rumore(7000, 600, 1.2, 0.85, 'lowpass'); [392, 494, 587, 784, 1175].forEach(function (f) { tono(f, f * 1.004, 1.35, 0.09, 'triangle', 0.04); tono(f * 1.006, f, 1.35, 0.06, 'sawtooth', 0.04); }); },
    onnisc: function () { [523, 698, 880, 1175, 1568].forEach(function (f, i) { tono(f, f * 1.5, 0.3, 0.1, 'sine', i * 0.045); }); rumore(6500, 900, 0.4, 0.3, 'bandpass', 0, null, 3); tono(1400, 180, 0.32, 0.1, 'sawtooth'); },
    ricciE: function () { for (let i = 0; i < 11; i++) tono(620 + i * 95 + Math.random() * 60, 900 + i * 120, 0.09, 0.13, 'triangle', i * 0.045); rumore(2500, 6000, 0.5, 0.18, 'highpass'); },
    ascendeE: function () { [196, 247, 294, 392, 494, 587].forEach(function (f, i) { tono(f, f * 1.26, 2.0, 0.1, 'triangle', i * 0.09); tono(f * 2.008, f * 2.52, 1.9, 0.04, 'sine', i * 0.09); }); rumore(700, 6500, 2.0, 0.2, 'bandpass', 0, null, 1.2); },
    onda: function () { tono(160, 520, 0.5, 0.35, 'triangle'); rumore(400, 2400, 0.5, 0.2); },
    ambra: function () { [1320, 1760, 2217, 2640].forEach(function (f, i) { tono(f, f * 0.995, 0.7, 0.13, 'triangle', i * 0.035); }); rumore(6000, 1200, 0.3, 0.4, 'bandpass', 0, null, 3); tono(200, 55, 0.4, 0.6); },
    scheggia: function () { tono(2900 + Math.random() * 900, 2100, 0.07, 0.16, 'triangle'); rumore(7000, 3500, 0.07, 0.34, 'highpass'); },
    frantumi: function () { rumore(8000, 2500, 0.45, 0.6, 'highpass'); for (let i = 0; i < 9; i++) tono(1800 + Math.random() * 2600, 1500, 0.12, 0.12, 'triangle', Math.random() * 0.32); tono(160, 45, 0.3, 0.7); },
    raggione: function () { tono(70, 58, 1.1, 0.5, 'sawtooth'); tono(420, 460, 1.1, 0.18, 'square'); rumore(900, 1600, 1.1, 0.5); },
    occhi: function () { tono(1200, 900, 0.8, 0.2, 'sawtooth'); rumore(2600, 1800, 0.8, 0.35); },
    tonfo: function () { tono(90, 26, 0.7, 1); rumore(500, 80, 0.5, 0.8, 'lowpass'); },
    dadoR: function () { let q = 0, d = 0.07; while (q < 1.12) { const f = 700 + Math.random() * 500; rumore(f * 2.4, f, 0.03, 0.75, 'bandpass', q, null, 3); tono(f, f * 0.7, 0.04, 0.3, 'triangle', q); tono(120, 60, 0.05, 0.35, 'sine', q); q += d; d *= 1.17; } },
    dadoUno: function () { [392, 370, 349, 262].forEach(function (f, i) { tono(f, f * (i === 3 ? 0.94 : 1), i === 3 ? 0.75 : 0.17, 0.26, 'sawtooth', i * 0.17); tono(f / 2, f / 2, i === 3 ? 0.7 : 0.17, 0.2, 'triangle', i * 0.17); }); },
    cartaS: function () { for (let i = 0; i < 26; i++) rumore(2600 + Math.random() * 3600, 1800, 0.022, 0.55, 'bandpass', i * 0.013, null, 1.4); rumore(5200, 2400, 0.34, 0.4, 'highpass'); },
    evAttento: function () { [0, 0.16, 0.32].forEach(function (q) { tono(980, 940, 0.1, 0.34, 'square', q); tono(490, 470, 0.1, 0.2, 'triangle', q); }); },
    evFischia: function () { tono(1900, 420, 0.95, 0.24, 'sine'); rumore(3600, 900, 0.95, 0.16, 'bandpass', 0, null, 4); },
    evBotto: function () { tono(130, 28, 0.8, 1); rumore(2600, 80, 0.7, 1, 'lowpass'); },
    evStella: function () { rumore(5200, 1200, 0.4, 0.5, 'bandpass'); [1318, 1760, 2217, 2637].forEach(function (f, i) { tono(f, f * 0.98, 0.5, 0.14, 'triangle', i * 0.04); }); tono(150, 50, 0.3, 0.7); },
    evRotola: function () { rumore(160, 240, 2.4, 0.8, 'lowpass'); for (let i = 0; i < 14; i++) { tono(95, 48, 0.1, 0.55, 'triangle', i * 0.17); rumore(900, 300, 0.05, 0.3, 'bandpass', i * 0.17 + 0.02); } },
    evBasso: function () { for (let i = 0; i < 9; i++) tono(78, 40, 0.2, 0.9, i % 2 ? 'square' : 'sine', i * 0.26); rumore(200, 1400, 2.2, 0.3, 'bandpass'); },
    evBoccale: function () { rumore(6200, 2600, 0.24, 0.7, 'highpass'); for (let i = 0; i < 9; i++) tono(2100 + Math.random() * 3000, 1900, 0.08, 0.16, 'triangle', Math.random() * 0.16); rumore(900, 300, 0.35, 0.5, 'bandpass', 0.05); },
    moneta: function () { tono(988, 988, 0.09, 0.3, 'square'); tono(1319, 1319, 0.42, 0.3, 'square', 0.09); tono(2637, 2637, 0.3, 0.08, 'sine', 0.09); },
    motore: function () { [0, 0.5, 1.0].forEach(function (q) { tono(60, 110, 0.55, 0.32, 'sawtooth', q); }); rumore(300, 700, 1.4, 0.25, 'lowpass'); },
    sgommata: function () { rumore(1900, 900, 0.7, 0.35, 'bandpass', 0, null, 9); tono(70, 170, 0.8, 0.3, 'sawtooth'); },
    portiera: function () { tono(120, 50, 0.12, 0.8); rumore(900, 200, 0.1, 0.5, 'lowpass'); },
    perfetta: function () { tono(1760, 1720, 0.5, 0.3, 'triangle'); tono(2640, 2600, 0.4, 0.16, 'sine'); rumore(5200, 2600, 0.12, 0.4, 'bandpass', 0, null, 6); tono(120, 50, 0.2, 0.6); },
    giravento: function () { rumore(400, 2400, 0.58, 0.22, 'bandpass', 0.03); },
    lancetta: function () {      // tic, tac: parte lento e accelera mentre l'ombrello gira, poi l'ultimo rintocco
      let q = 0, d = 0.15; for (let i = 0; q < 0.6; i++) { const tac = i % 2, f = tac ? 1650 : 2250, v = 0.75 + 0.25 * q / 0.6; rumore(f * 2.1, f * 1.7, 0.014, 0.9 * v, 'bandpass', q, null, 4); tono(f, f * 0.94, 0.032, 0.34 * v, 'triangle', q); tono(f * 2.74, f * 2.6, 0.018, 0.12 * v, 'sine', q); tono(tac ? 210 : 270, 150, 0.03, 0.3 * v, 'sine', q); q += d; d = Math.max(0.024, d * 0.8); }
      tono(1180, 1165, 0.55, 0.2, 'triangle', 0.6); tono(2950, 2930, 0.4, 0.08, 'sine', 0.6); rumore(3800, 2400, 0.02, 0.8, 'bandpass', 0.6, null, 3); rumore(500, 2400, 0.55, 0.13, 'bandpass', 0.04); },
    bici: function () { [0, 0.11, 0.3, 0.41].forEach(function (q) { tono(2350, 2330, 0.22, 0.2, 'sine', q); tono(3520, 3500, 0.14, 0.09, 'sine', q); }); rumore(300, 1700, 0.55, 0.4, 'bandpass'); rumore(2200, 400, 0.42, 0.45, 'bandpass', 0.5); },
    patria: function () { rumore(500, 1500, 0.35, 0.3, 'bandpass', 0.05); [196, 247, 294].forEach(function (f, i) { tono(f, f, 0.5, 0.16, 'triangle', 0.06 + i * 0.05); }); },
manciata: function () { rumore(1800, 5200, 0.14, 0.3); for (let i = 0; i < 16; i++) { const q = 0.26 + Math.random() * 0.32, f = 1500 + Math.random() * 2400; tono(f, f * 0.8, 0.028, 0.16, 'square', q); rumore(f * 1.6, f, 0.022, 0.4, 'bandpass', q, null, 5); } },
    scivola: function () { tono(420, 1500, 0.3, 0.26, 'triangle'); rumore(900, 4200, 0.2, 0.3); },
    mattoni: function () { rumore(420, 90, 0.18, 0.8, 'lowpass'); for (let i = 0; i < 14; i++) { const q = Math.random() * 0.3, f = 1300 + Math.random() * 2600; tono(f, f * 0.7, 0.03, 0.2, 'square', q); rumore(f * 1.5, f, 0.025, 0.45, 'bandpass', q, null, 5); } },
    fulmine: function () { rumore(7800, 1400, 0.16, 1, 'highpass'); rumore(5200, 900, 0.1, 0.9, 'highpass', 0.19); rumore(5200, 900, 0.1, 0.8, 'highpass', 0.4); tono(120, 26, 1.5, 0.9, 'sawtooth', 0.03); rumore(900, 60, 2.2, 0.9, 'lowpass', 0.05); rumore(420, 50, 2.6, 0.6, 'lowpass', 0.5); for (let i = 0; i < 14; i++) tono(1400 + Math.random() * 1800, 300, 0.03, 0.14, 'square', 0.05 + i * 0.045); },
    // l'orologio che corre al contrario: ronzio del raggio che sale, tic tac sempre piu' fitto, nota all'indietro
    indietro: function () { const D9 = 2.4; tono(70, 190, D9, 0.5, 'sawtooth'); tono(105, 420, D9, 0.22, 'square'); rumore(900, 3600, D9, 0.4); for (let i = 0, q = 0; q < D9 - 0.1; i++) { const p = 0.2 - 0.013 * Math.min(i, 11); tono(i % 2 ? 1750 : 2300, i % 2 ? 1500 : 2050, 0.028, 0.5, 'triangle', q); rumore(3200, 5200, 0.03, 0.4, 'bandpass', q, null, 3); q += p; } for (let i = 0; i < 7; i++) tono(1180 - i * 60, 1480 - i * 40, 0.12, 0.2, 'sine', 0.3 + i * 0.29); },
    // l'elastico delle mutande che si tende, sempre piu' acuto, e che poi schiocca
    tiraM: function (n) { const k = 1 + 0.22 * (((n || 1) - 1) % 3); tono(150 * k, 520 * k, 0.3, 0.5, 'sawtooth'); tono(152 * k, 700 * k, 0.32, 0.3, 'triangle', 0.02); for (let i = 0; i < 12; i++) rumore(1500 * k + i * 170, 900, 0.018, 0.55, 'bandpass', i * 0.024, null, 5); rumore(900, 2600, 0.28, 0.35, 'bandpass', 0, null, 1.5); },
    schioccoM: function () { rumore(5200, 900, 0.05, 1, 'bandpass'); rumore(1800, 300, 0.09, 1, 'lowpass'); tono(260, 90, 0.14, 0.8, 'sine'); for (let i = 0; i < 7; i++) tono(330 - i * 14, 210 - i * 8, 0.06, 0.45 * (1 - i / 8), 'triangle', 0.07 + i * 0.062); },
    // pianto da grande: un "buaaah" che sale e poi si spezza in singhiozzi. Da 100 in su e' una voce di donna
    pianto: function (n) { const lei = n >= 100, f = (lei ? 305 : 168) * [1, 1.07, 0.95][(n || 0) % 3], z = lei ? 1.16 : 1, fo = function (h, ris, v) { const b = C.createBiquadFilter(), g = C.createGain(); b.type = 'bandpass'; b.frequency.value = h * z; b.Q.value = ris; g.gain.value = v; b.connect(g); g.connect(uscita); return b; }, B9 = [fo(760, 2.4, 1.6), fo(1180, 3, 1.3), fo(2600, 5, 0.8)];
      [1, 1.01].forEach(function (d) { B9.forEach(function (b) { tono(f * 0.95 * d, f * 1.55 * d, 0.16, 0.6, 'sawtooth', 0, b); tono(f * 1.55 * d, f * 1.3 * d, 0.42, 0.9, 'sawtooth', 0.14, b); for (let i = 0; i < 4; i++) tono(f * (1.45 - 0.09 * i) * d, f * (1.12 - 0.08 * i) * d, 0.11, 0.8 - 0.13 * i, 'sawtooth', 0.6 + i * 0.165, b); }); }); for (let i = 0; i < 4; i++) rumore(1500, 1000, 0.05, 0.3 - 0.05 * i, 'bandpass', 0.57 + i * 0.165, null, 2); },
    // Johan: il martello che fischia e si schianta, il braccio che si carica e spara
    fischiaL: function () { rumore(300, 2600, 0.22, 0.9, 'bandpass', 0, null, 1.4); tono(420, 90, 0.22, 0.3, 'triangle'); },
    martelloL: function () { tono(130, 24, 0.9, 1); tono(62, 30, 0.7, 0.7, 'sawtooth'); rumore(4200, 120, 0.4, 1, 'lowpass'); for (let i = 0; i < 26; i++) { const q = 0.06 + Math.random() * 0.95, f = 1100 + Math.random() * 2800, v = 0.3 * (1.1 - q); tono(f, f * 0.75, 0.028, v, 'square', q); rumore(f * 1.6, f, 0.022, v * 1.6, 'bandpass', q, null, 5); } },
    caricaB: function () { tono(160, 1500, 0.42, 0.34, 'sawtooth'); tono(480, 3000, 0.42, 0.12, 'square'); rumore(900, 6200, 0.42, 0.4); },
    laserB: function () { const D9 = 0.62; tono(1600, 140, 0.16, 0.5, 'sawtooth'); tono(96, 78, D9, 0.8, 'sawtooth'); tono(560, 430, D9, 0.24, 'square'); rumore(1500, 2200, D9, 0.55); for (let i = 0; i < 6; i++) tono(900 - i * 40, 640, 0.09, 0.14, 'sawtooth', i * 0.1); },
    // "Offro io": i sorsi, il singhiozzo, il palloncino che si sgonfia
    gluG: function (n) { const k = 1 + 0.09 * (n || 0); [0, 0.13, 0.26].forEach(function (q) { tono(170 * k, 360 * k, 0.09, 0.8, 'sine', q); tono(340 * k, 620 * k, 0.05, 0.25, 'sine', q + 0.02); rumore(600 * k, 300, 0.05, 0.35, 'lowpass', q); }); },
    hicP: function (n) { const k = n ? 1.7 : 1; tono(260 * k, 780 * k, 0.07, 0.8, 'sawtooth'); tono(520 * k, 1300 * k, 0.06, 0.4, 'triangle'); rumore(2200, 900, 0.03, 0.7, 'bandpass', 0.07, null, 3); },
    sgonfiaP: function () { for (let i = 0; i < 44; i++) { const q = i * 0.031, k = 1 - q / 1.55, f = 150 + 130 * Math.sin(q * 9) + 180 * k; tono(f, f * 0.7, 0.03, 0.7 * k + 0.1, 'sawtooth', q); rumore(1500 + 900 * Math.sin(q * 9), 900, 0.035, 0.7 * k + 0.1, 'bandpass', q, null, 1.5); } tono(900, 260, 1.4, 0.16, 'triangle'); },
    tonfetto: function () { tono(210, 90, 0.12, 0.7, 'sine'); rumore(600, 260, 0.09, 0.5, 'lowpass'); tono(620, 980, 0.09, 0.2, 'sine', 0.05); },
    ciuccio: function () { tono(320, 1250, 0.07, 0.8, 'sine'); rumore(1600, 900, 0.05, 0.5, 'bandpass', 0.045, null, 2); },
    // "u-e'": prima la vocale chiusa, poi quella aperta, con la voce che si incrina
    ue: function (n) { const piano = n >= 100 ? 0.3 : 1, f = [455, 500, 480, 540, 465, 565][(n || 0) % 100 % 6], fo = function (h, ris, v) { const b = C.createBiquadFilter(), g = C.createGain(); b.type = 'bandpass'; b.frequency.value = h; b.Q.value = ris; g.gain.value = v * piano; b.connect(g); g.connect(uscita); return b; }, u1 = fo(520, 2.2, 1.5), e1 = fo(820, 2.4, 1.5), e2 = fo(1950, 4, 1.3), e3 = fo(3100, 5, 0.7);
      [1, 1.012].forEach(function (d) { tono(f * 0.8 * d, f * 1.02 * d, 0.13, 0.8, 'sawtooth', 0, u1); [e1, e2, e3].forEach(function (b) { tono(f * 1.02 * d, f * 1.16 * d, 0.13, 0.7, 'sawtooth', 0.09, b); tono(f * 1.18 * d, f * 0.74 * d, 0.34, 0.9, 'sawtooth', 0.17, b); }); }); for (let i = 0; i < 6; i++) rumore(2300, 1700, 0.03, 0.22 * piano, 'bandpass', 0.18 + i * 0.045, null, 3); },
    caricaG: function () { tono(140, 1400, 0.65, 0.34, 'sawtooth'); tono(420, 3200, 0.65, 0.12, 'square'); rumore(700, 6200, 0.65, 0.4); for (let i = 0; i < 9; i++) tono(2300, 2150, 0.02, 0.2, 'triangle', 0.6 - 0.6 / (1 + i * 0.8)); },
    raggioG: function () { const D9 = 3.15; tono(58, 50, D9, 0.8, 'sawtooth'); tono(87, 78, D9, 0.4, 'sawtooth'); tono(420, 380, D9, 0.14, 'square'); rumore(1100, 1900, D9, 0.55); rumore(4200, 180, 0.5, 1, 'lowpass'); for (let i = 0; i < 12; i++) { const f = 500 + 420 * Math.sin(i * 1.7); tono(f, f * 1.35, 0.27, 0.13, 'sawtooth', i * 0.26); rumore(1800 + 900 * Math.sin(i * 2.1), 900, 0.24, 0.3, 'bandpass', i * 0.26, null, 2); } },
    spento: function () { tono(620, 60, 0.55, 0.4, 'sawtooth'); rumore(2600, 300, 0.5, 0.4, 'bandpass'); rumore(6200, 3600, 0.9, 0.12, 'highpass', 0.3); },
    tosse: function () { [0, 0.17].forEach(function (q) { rumore(900, 420, 0.09, 0.7, 'bandpass', q, null, 1.6); tono(190, 120, 0.08, 0.35, 'sawtooth', q); }); rumore(2400, 700, 0.35, 0.14, 'bandpass', 0.25); },
    pennellata: function () { rumore(700, 2600, 0.26, 0.6, 'bandpass'); rumore(1500, 500, 0.2, 0.3, 'lowpass', 0.08); tono(320, 180, 0.12, 0.14, 'sine', 0.12); },
    pietraU: function () { rumore(260, 120, 0.7, 0.9, 'lowpass'); rumore(1500, 900, 0.6, 0.14, 'bandpass'); tono(70, 48, 0.6, 0.5, 'sine'); tono(95, 40, 0.25, 0.9, 'sine', 0.45); rumore(500, 120, 0.2, 0.7, 'lowpass', 0.45); },
    ali: function () { for (let i = 0; i < 9; i++) rumore(900, 400, 0.05, 0.5 - i * 0.03, 'bandpass', i * 0.075); [0.85, 1.1].forEach(function (q) { tono(300, 240, 0.09, 0.2, 'triangle', q); tono(250, 330, 0.14, 0.2, 'triangle', q + 0.09); }); },
    splat: function () { tono(1300, 500, 0.12, 0.12, 'sine', 0); rumore(900, 240, 0.14, 0.9, 'lowpass', 0.1); rumore(2600, 900, 0.09, 0.5, 'bandpass', 0.1); tono(190, 70, 0.12, 0.4, 'sine', 0.1); },
    salone: function () { for (let i = 0; i < 9; i++) { rumore(6200, 4600, 0.02, 0.5, 'highpass', i * 0.075); rumore(4800, 3600, 0.02, 0.4, 'highpass', i * 0.075 + 0.03); } rumore(1800, 2300, 0.7, 0.18, 'bandpass'); },
    tadaa: function () { [523, 659, 784, 1047].forEach(function (f, i) { tono(f, f, 0.16, 0.18, 'triangle', i * 0.06); }); [1047, 1319, 1568].forEach(function (f) { tono(f, f, 0.6, 0.13, 'triangle', 0.27); }); for (let i = 0; i < 12; i++) tono(2400 + Math.random() * 2600, 3000, 0.07, 0.05, 'sine', 0.25 + i * 0.04); },
    sviene: function () { tono(1100, 180, 0.5, 0.24, 'triangle'); rumore(600, 200, 0.4, 0.2, 'lowpass', 0.1); },
    boccaA: function () { tono(70, 190, 0.6, 0.6, 'sawtooth'); rumore(300, 1100, 0.6, 0.4, 'bandpass'); tono(140, 420, 0.5, 0.2, 'triangle', 0.1); },
    risucchio: function () { rumore(500, 4200, 0.62, 0.8, 'bandpass', 0, null, 2); tono(200, 1300, 0.6, 0.16, 'sine'); },
    gnam: function () { rumore(1800, 300, 0.1, 1, 'lowpass'); tono(120, 45, 0.22, 0.9, 'sine'); rumore(3000, 1200, 0.05, 0.6); },
    mastica: function () { for (let i = 0; i < 4; i++) { rumore(1100, 420, 0.09, 0.6, 'lowpass', i * 0.23); rumore(2400, 1300, 0.05, 0.3, 'bandpass', i * 0.23 + 0.03); } },
    rutto: function () { for (let i = 0; i < 26; i++) { const f = 92 - i * 1.2 + Math.random() * 16; tono(f, f * 0.8, 0.045, 0.55, 'sawtooth', i * 0.026); } rumore(420, 260, 0.7, 0.6, 'bandpass', 0, null, 2); },
    sputa: function () { rumore(1600, 500, 0.09, 0.8, 'bandpass'); tono(420, 160, 0.09, 0.3, 'sine'); [0.42, 0.56].forEach(function (q) { rumore(500, 140, 0.07, 0.7, 'lowpass', q); tono(150, 80, 0.06, 0.4, 'sine', q); }); },
    pesta: function () { tono(210, 52, 0.2, 0.9, 'sine'); rumore(900, 200, 0.12, 0.8, 'lowpass'); tono(260, 780, 0.2, 0.2, 'triangle', 0.05); tono(780, 420, 0.16, 0.12, 'triangle', 0.22); },
    pat: function () { rumore(1300, 500, 0.05, 0.6, 'lowpass'); tono(260, 180, 0.06, 0.25, 'sine'); },
    mitragliata: function () { for (let i = 0; i < 17; i++) { const q = i * 0.1; rumore(2600, 500, 0.06, 0.8, 'lowpass', q); rumore(5200, 2000, 0.025, 0.4, 'highpass', q); tono(150, 50, 0.06, 0.5, 'sine', q); rumore(1500, 700, 0.03, 0.3, 'bandpass', q + 0.03); } },
    // Vellacci: il fumogeno si stacca dalla cintura, l'anello salta, la leva scatta; poi rimbalza e soffia
    spinaV: function () { rumore(2600, 1500, 0.05, 0.5, 'bandpass', 0, null, 3); tono(2300, 2900, 0.05, 0.22, 'triangle', 1.0); rumore(5200, 3800, 0.06, 0.6, 'bandpass', 1.0, null, 4); tono(3400, 3100, 0.22, 0.1, 'sine', 1.03); rumore(3000, 1600, 0.05, 0.6, 'bandpass', 1.28, null, 3); rumore(700, 1900, 0.2, 0.4, 'bandpass', 1.82, null, 1.2); },
    fumogenoV: function () { [[0.24, 0.5], [0.5, 0.32], [0.66, 0.2]].forEach(function (q) { tono(900, 620, 0.09, q[1] * 0.5, 'triangle', q[0]); rumore(2400, 900, 0.06, q[1], 'bandpass', q[0], null, 2.5); }); rumore(5200, 2600, 2.6, 0.5, 'bandpass', 0.1, null, 0.8); rumore(900, 420, 2.4, 0.45, 'lowpass', 0.2); },
    tiraC: function () { rumore(900, 3400, 1.5, 0.5, 'bandpass', 0, null, 1.4); for (let i = 0; i < 22; i++) rumore(3000 + Math.random() * 3000, 2000, 0.015, 0.45, 'bandpass', 0.1 + Math.random() * 1.35, null, 4); tono(150, 230, 1.5, 0.05, 'triangle'); },
    tirettoC: function () { rumore(1000, 3000, 0.5, 0.4, 'bandpass', 0, null, 1.4); for (let i = 0; i < 7; i++) rumore(3500 + Math.random() * 2500, 2000, 0.015, 0.4, 'bandpass', Math.random() * 0.45, null, 4); },
    espiraC: function () { rumore(1500, 420, 1.5, 0.9, 'bandpass', 0, null, 0.7); rumore(400, 160, 1.5, 0.5, 'lowpass'); tono(120, 70, 1.4, 0.12, 'sine'); },
    voloC: function () { tono(320, 1500, 1.7, 0.2, 'sine'); tono(324, 1512, 1.7, 0.1, 'triangle', 0.02); rumore(300, 1800, 1.5, 0.3, 'bandpass', 0, null, 1.5); },
    zebedeiE: function () { rumore(1400, 260, 0.09, 1, 'lowpass'); tono(150, 55, 0.16, 0.9, 'sine'); rumore(3200, 1500, 0.04, 0.6, 'bandpass'); [1760, 2637, 3520].forEach(function (f, i) { tono(f, f * 0.995, 0.9 - i * 0.2, 0.17 - i * 0.04, 'sine', 0.05); }); tono(2100, 520, 0.75, 0.13, 'triangle', 0.34); },
    scanV: function () { for (let i = 0; i < 3; i++) tono(i % 2 ? 1500 : 420, i % 2 ? 420 : 1500, 0.24, 0.13, 'sine', i * 0.25); for (let i = 0; i < 16; i++) tono(2600, 2600, 0.02, 0.05, 'square', i * 0.048); },
    copiaV: function () { for (let i = 0; i < 13; i++) { const f = 300 + Math.random() * 2400; tono(f, f, 0.035, 0.1, 'square', i * 0.035); } tono(180, 900, 0.5, 0.16, 'sawtooth'); rumore(900, 5000, 0.4, 0.35, 'bandpass', 0.05, null, 2); },
    tvV: function () { tono(120, 45, 0.25, 0.9, 'sine'); rumore(700, 160, 0.16, 0.8, 'lowpass'); rumore(2600, 1400, 0.06, 0.4, 'bandpass', 0.02); tono(520, 500, 0.35, 0.06, 'triangle', 0.08); },
    accendeV: function () { rumore(6000, 3000, 0.7, 0.28, 'highpass'); tono(60, 60, 0.7, 0.2, 'sawtooth'); tono(5200, 7800, 0.5, 0.03, 'sine'); },
    dentroV: function () { tono(1400, 60, 0.8, 0.3, 'sawtooth'); rumore(4000, 200, 0.8, 0.6, 'bandpass', 0, null, 2); tono(55, 49, 3.6, 0.32, 'sine', 0.3); tono(82, 73, 3.4, 0.16, 'triangle', 0.35); for (let i = 0; i < 34; i++) { const q = 0.4 + 3.4 * (1 - Math.pow(1 - i / 34, 1.9)); rumore(3600, 2400, 0.02, 0.4, 'bandpass', q, null, 5); } },
    boatoV: function () { tono(95, 28, 0.5, 1, 'sine'); rumore(900, 80, 0.5, 1, 'lowpass'); rumore(3000, 600, 0.12, 0.5, 'bandpass'); },
    centriV: function () { for (let i = 0; i < 9; i++) rumore(300 + 120 * (i % 2), 1500, 0.06, 0.6, 'bandpass', i * 0.06, null, 2); tono(160, 520, 0.55, 0.2, 'sawtooth'); },
    fuocoV: function () { rumore(500, 1500, 0.55, 0.9, 'lowpass'); for (let i = 0; i < 12; i++) rumore(2500 + Math.random() * 3000, 1500, 0.02, 0.5, 'bandpass', Math.random() * 0.5, null, 3); },
    anniV: function () { tono(392, 392, 1.1, 0.12, 'triangle'); tono(311, 311, 1.1, 0.12, 'triangle', 0.02); tono(98, 92, 1.1, 0.3, 'sine'); rumore(700, 500, 1.0, 0.14, 'bandpass', 0, null, 3); },
    fuoriV: function () { tono(80, 1500, 0.4, 0.2, 'sawtooth'); rumore(300, 5000, 0.4, 0.5, 'bandpass'); tono(1900, 1900, 0.05, 0.22, 'sine', 0.75); tono(1500, 1500, 0.07, 0.2, 'sine', 1.25); },
    fotoU: function () { rumore(5200, 3000, 0.025, 0.8, 'highpass'); rumore(3000, 2000, 0.03, 0.7, 'bandpass', 0.07); tono(2200, 5200, 0.5, 0.05, 'sine', 0.1); },
    legno: function () { rumore(500, 900, 0.4, 0.3, 'bandpass'); tono(300, 520, 0.4, 0.12, 'sawtooth'); },
    ferraglia: function () { for (let i = 0; i < 14; i++) { const f = 1500 + Math.random() * 3200; tono(f, f * 0.985, 0.12, 0.09, 'triangle', i * 0.05); rumore(f, f * 0.8, 0.03, 0.35, 'bandpass', i * 0.05, null, 6); } },
    ruote: function () { for (let i = 0; i < 22; i++) rumore(420 + Math.random() * 300, 180, 0.03, 0.6, 'lowpass', i * 0.034); rumore(240, 200, 0.8, 0.5, 'lowpass'); tono(980, 1160, 0.3, 0.05, 'sawtooth', 0.2); },
    coperchio: function () { tono(180, 90, 0.3, 0.7, 'triangle'); rumore(1300, 300, 0.18, 1, 'lowpass'); tono(640, 610, 0.35, 0.16, 'triangle'); rumore(900, 260, 0.1, 0.6, 'lowpass', 0.17); },
    getto: function () { rumore(1700, 1500, 3.0, 0.34, 'bandpass', 0, null, 0.8); rumore(3800, 3300, 3.0, 0.14, 'highpass'); for (let i = 0; i < 46; i++) { const f = 700 + Math.random() * 1500; tono(f, f * 1.5, 0.035, 0.05, 'sine', 0.1 + i * 0.062 + Math.random() * 0.03); } },
    sfrigola: function () { rumore(5200, 2600, 2.5, 0.22, 'highpass'); for (let i = 0; i < 24; i++) { const f = 160 + Math.random() * 240; tono(f, f * 1.9, 0.09, 0.16, 'sine', 0.2 + i * 0.1 + Math.random() * 0.05); } tono(150, 42, 2.4, 0.16, 'sawtooth'); },
    monta: function () { for (let i = 0; i < 30; i++) { const q = i * 0.045 + Math.random() * 0.02; rumore(2600 + Math.random() * 1800, 1200, 0.022, 0.55, 'bandpass', q, null, 2); tono(700 + i * 28, 520 + i * 28, 0.03, 0.14, 'square', q); } },
    caricaL: function () { tono(110, 880, 0.7, 0.3, 'sawtooth'); tono(220, 1760, 0.7, 0.14, 'square'); rumore(500, 5200, 0.7, 0.3); },
    cannoneL: function () { tono(62, 48, 1.25, 0.8, 'sawtooth'); tono(300, 260, 1.25, 0.24, 'square'); tono(1240, 1180, 1.2, 0.08, 'sawtooth'); rumore(900, 2400, 1.25, 0.6); rumore(4200, 200, 0.4, 0.9, 'lowpass'); },
    cenereL: function () { rumore(2600, 500, 0.9, 0.4, 'bandpass'); rumore(7000, 3200, 0.7, 0.12, 'highpass', 0.1); },
    infilza: function () { rumore(5200, 1400, 0.09, 0.6, 'highpass'); tono(150, 40, 0.3, 0.9); rumore(1100, 260, 0.28, 0.8, 'lowpass', 0.03); rumore(2400, 700, 0.2, 0.4, 'bandpass', 0.08); },
    alza: function () { rumore(300, 1300, 0.6, 0.4, 'bandpass'); tono(80, 170, 0.6, 0.2, 'sawtooth'); },
    piantaL: function () { tono(84, 24, 0.7, 1); rumore(700, 90, 0.45, 0.8, 'lowpass'); rumore(3000, 900, 0.12, 0.5); tono(420, 400, 0.5, 0.1, 'triangle', 0.02); },
    braghe: function () { rumore(2600, 5600, 0.13, 0.7, 'bandpass', 0, null, 2); tono(1500, 300, 0.32, 0.22, 'triangle', 0.08); rumore(900, 300, 0.12, 0.5, 'lowpass', 0.12); },
    risata: function () { for (let i = 0; i < 9; i++) { const q = i * 0.15 + (i > 4 ? 0.22 : 0), f = 230 - (i % 5) * 14; tono(f * 1.12, f * 0.86, 0.1, 0.3, 'sawtooth', q); rumore(1050, 800, 0.1, 0.5, 'bandpass', q, null, 5); rumore(2400, 2100, 0.09, 0.2, 'bandpass', q, null, 6); } },
    guizzo: function () { rumore(500, 2400, 0.16, 0.42, 'bandpass'); rumore(260, 120, 0.09, 0.3, 'lowpass'); },
    fuga: function () { tono(520, 1900, 0.4, 0.2, 'triangle'); for (let i = 0; i < 18; i++) { rumore(700, 200, 0.05, 0.5 * (1 - i / 22), 'lowpass', 0.3 + i * 0.125); rumore(3000, 1500, 0.03, 0.2 * (1 - i / 22), 'bandpass', 0.31 + i * 0.125); } },
    formiche: function () { for (let i = 0; i < 46; i++) { const f = 2600 + Math.random() * 3400; rumore(f, f * 0.7, 0.016, 0.2 + 0.3 * Math.min(1, i / 14) * (i > 34 ? (46 - i) / 12 : 1), 'bandpass', i * 0.026 + Math.random() * 0.02, null, 5); } rumore(1500, 3200, 1.1, 0.12, 'bandpass', 0.05); },
    assalto: function () { for (let i = 0; i < 16; i++) { const f = 3000 + Math.random() * 3000; rumore(f, f * 0.6, 0.02, 0.4, 'bandpass', i * 0.018, null, 5); } tono(190, 80, 0.22, 0.4, 'triangle'); },
    morsetto: function () { const f = 1700 + Math.random() * 1500; tono(f, f * 0.55, 0.035, 0.2, 'square'); rumore(4200, 1800, 0.04, 0.42, 'bandpass', 0, null, 3); rumore(3600, 5200, 0.05, 0.16, 'bandpass', 0.05); },
    puntura: function () { const f = 2100 + Math.random() * 900; tono(f, f * 1.5, 0.05, 0.22, 'square'); rumore(5200, 2400, 0.05, 0.5, 'highpass'); },
    spenta: function () { tono(700, 120, 0.4, 0.18, 'square'); },
    mira: function () { tono(140, 900, 0.2, 0.25, 'sawtooth'); rumore(900, 5000, 0.2, 0.18, 'bandpass', 0, null, 6); },
    nero: function () { tono(70, 22, 0.6, 1, 'sawtooth'); tono(1500, 60, 0.35, 0.3, 'square'); rumore(300, 60, 0.6, 0.9, 'lowpass'); rumore(7000, 400, 0.18, 0.35, 'highpass'); },
    passi: function () { [0, 0.13, 0.26, 0.39].forEach(function (q) { rumore(260, 90, 0.07, 0.5, 'lowpass', q); }); },
    sniff: function () { rumore(1800, 5200, 0.24, 0.5, 'bandpass', 0, null, 2.5); rumore(2600, 6500, 0.12, 0.35, 'bandpass', 0.28, null, 3); },
    miccia: function () { rumore(5200, 7600, 0.7, 0.28, 'highpass'); rumore(3800, 5200, 0.5, 0.12, 'bandpass', 0.1, null, 4); },
    maradona: function () { tono(150, 20, 1.3, 1); tono(90, 28, 0.7, 0.8, 'triangle'); rumore(3400, 50, 1.1, 1, 'lowpass'); rumore(8000, 900, 0.16, 0.8, 'highpass'); rumore(700, 80, 0.7, 0.45, 'lowpass', 0.32); rumore(500, 70, 0.6, 0.25, 'lowpass', 0.6); },
    divino: function () { [261.6, 329.6, 392, 523.3, 659.3].forEach(function (f, i) { tono(f, f, 1.9, 0.16, 'triangle', i * 0.05); tono(f * 2.003, f * 2.003, 1.7, 0.05, 'sine', i * 0.05); }); },
    raggioLuce: function () { tono(520, 1040, 0.95, 0.22, 'sawtooth'); tono(130, 65, 1, 0.8); rumore(2400, 7000, 0.95, 0.3, 'bandpass', 0, null, 1.5); },
    lacrima: function () { tono(1500, 700, 0.09, 0.22); rumore(2400, 900, 0.1, 0.25, 'bandpass', 0, null, 3); },
    trombetta: function () { [523, 659, 784, 1046].forEach(function (f, i) { tono(f, f, i === 3 ? 0.35 : 0.1, 0.16, 'square', i * 0.085); }); rumore(6000, 7000, 0.3, 0.15, 'highpass', 0.26); },
    pacco: function () { tono(150, 34, 0.32, 0.55); rumore(2600, 200, 0.26, 0.42, 'lowpass'); tono(1300 + Math.random() * 700, 900, 0.07, 0.08, 'triangle', 0.03); },
    boom: function () { tono(120, 24, 0.9, 1); rumore(2400, 70, 0.75, 1, 'lowpass'); rumore(5200, 900, 0.14, 0.5, 'highpass'); },
    sillaba: function () { rumore(7000, 5200, 0.035, 0.3, 'highpass'); tono(420, 210, 0.05, 0.22, 'square'); },
    schizzo: function () { rumore(700, 2600, 0.12, 0.45, 'bandpass', 0, null, 2); tono(520, 130, 0.16, 0.3); rumore(500, 200, 0.14, 0.4, 'lowpass', 0.09); },
    pennellata: function () { rumore(1200, 3600, 0.2, 0.34, 'bandpass', 0, null, 1.2); },
    strappo: function () { for (let i = 0; i < 9; i++) rumore(3200 - i * 180, 1600, 0.045, 0.5, 'bandpass', i * 0.026, null, 2); tono(130, 34, 0.5, 0.9); rumore(5200, 1200, 0.3, 0.4, 'highpass'); },
    arcoR: function () { tono(210, 120, 0.16, 0.5, 'triangle'); tono(420, 260, 0.09, 0.25, 'sawtooth'); rumore(1800, 500, 0.06, 0.6, 'bandpass', 0, null, 2); rumore(2600, 5200, 0.2, 0.35, 'bandpass', 0.02, null, 1.4); rumore(700, 200, 0.07, 0.6, 'lowpass', 0.17); },      // la corda dell'arco e la freccia che fischia
    sparo: function () { rumore(4200, 300, 0.16, 0.9, 'lowpass'); tono(190, 45, 0.13, 0.7); rumore(7000, 3000, 0.04, 0.5, 'highpass'); rumore(900, 200, 0.4, 0.14, 'lowpass', 0.08); },
    mitra: function () { rumore(3200 + Math.random() * 900, 260, 0.095, 0.62, 'lowpass'); tono(150, 48, 0.085, 0.5); rumore(6500, 3500, 0.025, 0.3, 'highpass'); },
    fiammata: function () { rumore(5200, 7600, 0.14, 0.25, 'highpass'); rumore(420, 1500, 0.85, 0.75, 'bandpass', 0.05, null, 0.9); rumore(160, 420, 0.85, 0.6, 'lowpass', 0.05); },
    ragnatela: function () { rumore(1200, 6500, 0.16, 0.5, 'bandpass', 0, null, 3); tono(900, 2400, 0.12, 0.14, 'triangle'); rumore(3000, 900, 0.2, 0.3, 'bandpass', 0.14, null, 2); },
    frusta: function () { rumore(2200, 7800, 0.07, 0.35, 'bandpass', 0, null, 3); rumore(6500, 2200, 0.05, 0.8, 'highpass', 0.05); tono(180, 60, 0.1, 0.45, 'sine', 0.05); },
    fuoco: function () { rumore(500, 1800, 0.4, 0.4, 'bandpass'); }, goccia: function () { tono(900, 300, 0.14, 0.3); tono(700, 240, 0.14, 0.2, 'sine', 0.09); }, cura: function () { [523, 659, 784].forEach(function (f, i) { tono(f, f, 0.22, 0.16, 'triangle', i * 0.06); }); },
    fischio: function () { tono(1500, 2300, 0.13, 0.2, 'sine'); tono(2300, 1700, 0.2, 0.2, 'sine', 0.16); rumore(300, 1100, 0.45, 0.25, 'bandpass', 0.05); },
    graffio: function () { [0, 0.014, 0.028, 0.042].forEach(function (q) { rumore(5200, 2400, 0.08, 0.2, 'bandpass', q, null, 4); }); rumore(1500, 3600, 0.1, 0.2, 'bandpass'); },
    unghia: function () { tono(2600, 1500, 0.09, 0.16, 'triangle'); rumore(6000, 3000, 0.09, 0.3, 'highpass'); },
    soffio: function () { rumore(1800, 900, 0.5, 0.3, 'bandpass'); [1760, 2217, 2637].forEach(function (f, i) { tono(f, f, 0.3, 0.09, 'sine', 0.58 + i * 0.05); }); },
    sparisce: function () { rumore(400, 2800, 0.24, 0.4, 'bandpass'); tono(500, 90, 0.26, 0.3); },
    buio: function () { tono(220, 38, 0.9, 0.8); rumore(1600, 120, 0.9, 0.4, 'lowpass'); },
    galline: function () { [0, 0.13, 0.24, 0.42].forEach(function (q, i) { const f = 620 + Math.random() * 260; tono(f, f * (i === 3 ? 1.7 : 0.8), i === 3 ? 0.24 : 0.07, 0.13, 'sawtooth', q); }); rumore(700, 400, 0.35, 0.2, 'bandpass', 0.05); },
    legno: function () { tono(310, 190, 0.07, 0.4, 'triangle'); rumore(1300, 600, 0.05, 0.4, 'bandpass', 0, null, 2); rumore(6000, 3000, 0.16, 0.12, 'highpass', 0.02); },
    vetro: function () { for (let i = 0; i < 4; i++) tono(2600 + Math.random() * 2600, 2300, 0.07 + Math.random() * 0.07, 0.11, 'triangle', Math.random() * 0.07); rumore(7500, 4200, 0.07, 0.34, 'highpass'); },
    sorso: function () { rumore(5000, 7000, 0.05, 0.2, 'highpass', 0.1); [0.5, 0.64, 0.78].forEach(function (q) { tono(190, 340, 0.08, 0.42, 'sine', q); rumore(500, 260, 0.06, 0.25, 'lowpass', q); }); },
    bicchiere: function () { [2637, 3951, 5274].forEach(function (f, i) { tono(f, f * 0.998, 0.4 - i * 0.08, 0.18 - i * 0.04, 'sine'); }); rumore(3200, 900, 0.05, 0.5, 'bandpass'); tono(150, 60, 0.12, 0.6); },
    scatta: function () { rumore(4200, 2500, 0.03, 0.6, 'bandpass', 0.08, null, 5); tono(2400, 3400, 0.05, 0.18, 'triangle', 0.09); rumore(700, 3200, 0.2, 0.3, 'bandpass', 0.24); },
    inspira: function () { rumore(500, 2600, 0.9, 0.5, 'bandpass', 0.08, null, 2.5); tono(90, 200, 0.9, 0.18, 'sine', 0.08); },
    urlo: function (k) { k = k || 0; const t = C.currentTime, d = 0.27 + 0.03 * k, g = C.createGain(), b = C.createBiquadFilter(), f0 = 620 + 95 * k; b.type = 'bandpass'; b.frequency.value = 1500 + 260 * k; b.Q.value = 0.8; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.42 + 0.1 * k, t + 0.02); g.gain.setValueAtTime(0.42 + 0.1 * k, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.001, t + d); b.connect(g); g.connect(uscita); [1, 1.007, 2.01].forEach(function (m, i) { const o = C.createOscillator(), v = C.createOscillator(), vg = C.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * m * 0.8, t); o.frequency.linearRampToValueAtTime(f0 * m * 1.12, t + 0.06); o.frequency.linearRampToValueAtTime(f0 * m * 0.95, t + d); v.frequency.value = 27 + 3 * k; vg.gain.value = 34 + 10 * k; v.connect(vg); vg.connect(o.frequency); const z = C.createGain(); z.gain.value = i === 2 ? 0.25 : 0.5; o.connect(z); z.connect(b); o.start(t); v.start(t); o.stop(t + d + 0.02); v.stop(t + d + 0.02); }); rumore(2600, 3600, d * 0.8, 0.16, 'bandpass'); },
    uahu: function () { const t = C.currentTime, g = C.createGain(), d = 1.05; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.9, t + 0.05); g.gain.setValueAtTime(0.9, t + 0.75); g.gain.exponentialRampToValueAtTime(0.001, t + d); g.connect(uscita);
      [[[330, 380, 760, 560, 340, 320], 7], [[760, 900, 1250, 1000, 760, 700], 9]].forEach(function (z) { const b = C.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = z[1]; z[0].forEach(function (f, i) { b.frequency.linearRampToValueAtTime(f, t + [0, 0.08, 0.2, 0.34, 0.46, 1.0][i]); }); b.frequency.setValueAtTime(z[0][0], t); [1, 1.012, 0.5].forEach(function (m) { const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(210 * m, t); o.frequency.linearRampToValueAtTime(330 * m, t + 0.2); o.frequency.linearRampToValueAtTime(470 * m, t + 0.5); o.frequency.linearRampToValueAtTime(430 * m, t + d); o.connect(b); o.start(t); o.stop(t + d); }); const k = C.createGain(); k.gain.value = 1.3; b.connect(k); k.connect(g); }); rumore(900, 2400, 0.9, 0.4); },
    elastico: function () { tono(180, 620, 0.13, 0.32, 'triangle'); tono(240, 90, 0.2, 0.22, 'sine', 0.09); },
    schiaffo: function () { rumore(3600, 900, 0.06, 0.95, 'bandpass', 0, null, 0.8); rumore(1200, 400, 0.1, 0.5, 'lowpass', 0.01); tono(240, 90, 0.09, 0.45); },
    canto: function () { [392, 440, 523, 440, 392, 523, 587, 523].forEach(function (f, i) { tono(f, f * 1.01, 0.22, 0.2, 'triangle', i * 0.24); tono(f * 2, f * 2, 0.18, 0.05, 'sine', i * 0.24); }); },
    campanelli: function () { for (let i = 0; i < 9; i++) { const q = i * 0.09 + Math.random() * 0.04, f = 2000 + Math.random() * 900; tono(f, f * 0.99, 0.2, 0.15, 'sine', q); tono(f * 1.5, f * 1.49, 0.12, 0.06, 'sine', q); } },
    offeso: function () { tono(300, 110, 0.35, 0.35, 'square'); },
    confuso: function () { [0, 1, 2, 3, 4].forEach(function (i) { tono(700 + (i % 2) * 260, 520, 0.16, 0.16, 'sine', i * 0.13); }); },
    potenzia: function () { [262, 330, 392, 523].forEach(function (f, i) { tono(f, f, 0.25, 0.2, 'triangle', i * 0.07); }); },
    carico: function () { tono(660, 990, 0.18, 0.14, 'triangle'); },
    ritmo: function () { tono(880, 880, 0.08, 0.2, 'square'); }, tempo: function () { tono(880, 1320, 0.25, 0.3, 'square'); },
    salto: function () { rumore(300, 900, 0.14, 0.16); }, atterrato: function () { tono(90, 45, 0.1, 0.4); },
    tuffo: function () { rumore(500, 2200, 0.8, 0.7); tono(220, 60, 0.4, 0.4); }, ali: function () { for (let i = 0; i < 7; i++) rumore(900, 500, 0.05, 0.16, 'bandpass', i * 0.07 + Math.random() * 0.03); },
    tornado: function () { rumore(160, 620, 1.7, 0.75, 'bandpass', 0, null, 0.8); rumore(500, 1500, 1.6, 0.3, 'bandpass', 0.1, null, 1.4); tono(62, 88, 1.6, 0.32, 'sawtooth'); for (let i = 0; i < 14; i++) { const f = 1500 + Math.random() * 2200; tono(f, f * 0.97, 0.12, 0.07, 'triangle', 0.12 + i * 0.1 + Math.random() * 0.05); } },
    brindisi: function () { [0, 0.07, 0.19].forEach(function (q, i) { const f = 2500 + i * 420 + Math.random() * 300; tono(f, f * 0.98, 0.22, 0.12, 'triangle', q); tono(f * 1.52, f * 1.5, 0.14, 0.06, 'sine', q); rumore(5200, 3600, 0.03, 0.12, 'bandpass', q); }); rumore(520, 900, 0.75, 0.34, 'bandpass', 0.05, null, 1.6); rumore(1150, 1500, 0.6, 0.16, 'bandpass', 0.1, null, 2.2); },
    saracinesca: function () { for (let i = 0; i < 6; i++) rumore(2400, 900, 0.05, 0.2, 'bandpass', i * 0.03, null, 3); tono(110, 40, 0.3, 0.7); },
    morso: function () { rumore(1400, 500, 0.08, 0.4, 'lowpass'); rumore(900, 400, 0.08, 0.3, 'lowpass', 0.12); },
    via: function () { tono(440, 440, 0.12, 0.25, 'square'); tono(880, 880, 0.3, 0.25, 'square', 0.12); },
    ko: function () { tono(110, 28, 1.3, 1); rumore(2000, 90, 1.0, 0.7, 'lowpass'); }, tasto: function () { tono(520, 640, 0.06, 0.12, 'triangle'); }
  };
  // gli effetti piu' deboli salgono e i piu' forti scendono, ma un'esplosione resta piu' forte di un passo
  const canali = {};
  function fai(n, k) { if (!C || muto || !S[n]) return; const vero = uscita, g = SB.effetti && SB.effetti[n]; if (g) { if (!canali[n]) { canali[n] = C.createGain(); canali[n].gain.value = g; canali[n].connect(vero); } uscita = canali[n]; } try { S[n](k); } catch (e) {} uscita = vero; }
  // ---------- musiche ----------
  // base scura e lenta, 100 battiti al minuto come il tempo di Cappels
  function sintetica(si) { if (!C) return; if (giro) { clearInterval(giro); giro = null; } if (!si) return; prossimo = C.currentTime + 0.05; passo = 0; const N = [55, 55, 65.4, 49];
    giro = setInterval(function () { if (C.currentTime > prossimo + 0.5) prossimo = C.currentTime + 0.05; while (prossimo < C.currentTime + 0.25) { const q = prossimo - C.currentTime, p = passo % 16, b = N[Math.floor(passo / 16) % 4]; if (p === 0 || p === 7 || p === 10) tono(120, 38, 0.22, 1, 'sine', q, basso); if (p === 4 || p === 12) rumore(1900, 1200, 0.13, 0.7, 'bandpass', q, basso); if (p % 2 === 0) rumore(7500, 7500, 0.03, 0.22, 'highpass', q, basso); if (p === 0 || p === 3 || p === 6 || p === 11) tono(b, b, 0.24, 0.8, 'triangle', q, basso); if (passo % 64 === 40) tono(b * 6, b * 5.94, 0.9, 0.16, 'sawtooth', q, basso); passo++; prossimo += 0.15; } }, 60); }
  // le canzoni delle battaglie: stanno accanto alla pagina, si scaricano quando servono e si alternano a ogni incontro
  let scelta = Math.floor(Math.random() * SB.battaglie.length), corrente = null, fonteB = null, daB = 0, cielo = ''; const PROPRIE = function () { return { cielo: SB.cielo, ombra: SB.ombra }; }, byte = {}, quella = function () { return cielo && PROPRIE()[cielo] ? cielo : scelta; }, scheda = function (k) { return PROPRIE()[k] || SB.battaglie[k]; };
  function leggera(u, si, no) { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; let c = C; try { c = new O(2, 1, 32000); } catch (e) {} c.decodeAudioData(u, si, no); }      // 32 kHz: un terzo di memoria in meno sul telefono
  function scarica() { const k = quella(); if (!byte[k]) byte[k] = fetch(scheda(k).file).then(function (r) { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(function () { delete byte[k]; return null; }); return byte[k]; }
  // decodificarla prende quasi mezzo secondo: si apre mentre si sceglie l'arena, e resta qui finche' comincia l'incontro o si torna indietro
  let aperta = null;
  function apri() {
    if (!C) return Promise.resolve(null); const k = quella(); if (aperta && aperta.k === k) return aperta.p;
    const a = aperta = { k: k }; return a.p = scarica().then(function (u) { return u && new Promise(function (ok) { leggera(u.slice(0), ok, function () { ok(null); }); }); })
      .then(function (b) { if (!b && aperta === a) aperta = null; return b && { b: b, T: scheda(k) }; });
  }
  function richiudi() { aperta = null; }
  function preparaBattaglia() { return new Promise(function (ok) { if (!C) return ok(); const fine = setTimeout(ok, 9000); apri().then(function (q) { if (q) corrente = q; richiudi(); clearTimeout(fine); ok(); }); }); }
  function musica(si) { if (!C) return; if (fonteB) { const f = fonteB; f.g.gain.setTargetAtTime(0.0001, C.currentTime, 0.12); setTimeout(function () { try { f.stop(); f.disconnect(); f.buffer = null; } catch (e) {} }, 700); fonteB = null; } sintetica(false);
    if (!si) { corrente = null; return; } if (!corrente) { sintetica(true); return; }
    const T = corrente.T; fonteB = C.createBufferSource(); fonteB.buffer = corrente.b; fonteB.loop = true; fonteB.loopStart = T.giunta; fonteB.loopEnd = T.giunta + T.durata; fonteB.g = C.createGain(); fonteB.g.gain.value = T.forza; fonteB.connect(fonteB.g); fonteB.g.connect(basso); daB = C.currentTime + 0.02; fonteB.start(daB); if (corrente.T !== SB.cielo && corrente.T !== SB.ombra) scelta = (scelta + 1) % SB.battaglie.length; }
  // a che battito siamo della canzone che suona adesso, o null
  function battito() { if (!fonteB || !corrente || C.state !== 'running') return null; const T = corrente.T, t = C.currentTime - daB - (C.outputLatency || C.baseLatency || 0); return { n: (t - T.fase) / T.quarto, quarto: T.quarto }; }
  function panino(si) { if (!C) return; if (fonte) { const g = attenua, f = fonte; g.gain.setTargetAtTime(0.0001, C.currentTime, 0.12); setTimeout(function () { try { f.stop(); } catch (e) {} }, 600); fonte = null; basso.gain.setTargetAtTime(0.32, C.currentTime, 0.3); } if (si && canzone) { fonte = C.createBufferSource(); fonte.buffer = canzone; attenua = C.createGain(); attenua.gain.value = 1; fonte.connect(attenua); attenua.connect(uscita); fonte.start(); basso.gain.setTargetAtTime(0.0001, C.currentTime, 0.1); } }
  // la canzone del menu: gira senza stacchi finche' non comincia l'incontro
  let temaU = null, apre = false, temaB = null, temaF = null, temaG = null, vuole = false, da = 0;
  const FORTE = 0.5, VERSI = 0.89;      // la musica del menu, e quanto escono i versi rispetto al parlato
  function apriTema() { if (apre || temaB || !temaU) return; apre = true; leggera(temaU.slice(0), function (x) { apre = false; if (vuole) { temaB = x; tema(true); } }, function () { apre = false; }); }
  function tema(si) { vuole = si; if (!C) return;
    if (!si) { if (temaF) { const f = temaF; temaG.gain.setTargetAtTime(0.0001, C.currentTime, 0.16); setTimeout(function () { try { f.stop(); f.disconnect(); f.buffer = null; } catch (e) {} }, 900); temaF = null; } temaB = null; return; }
    if (temaF) return; if (!temaB) { apriTema(); return; } const T = SB.tema; temaF = C.createBufferSource(); temaF.buffer = temaB; temaF.loop = true; temaF.loopStart = T.giunta; temaF.loopEnd = T.giunta + T.durata; temaG = C.createGain(); temaF.connect(temaG); temaG.connect(uscita); da = C.currentTime + 0.03; temaG.gain.setValueAtTime(0.0001, da); temaG.gain.linearRampToValueAtTime(FORTE, da + 0.012); temaF.start(da, T.inizio || 0); }
  // a che secondo della canzone siamo, contando il ritardo delle casse (o -1 se non suona)
  function punto() { if (!temaF || C.state !== 'running') return -1; const T = SB.tema; let t = C.currentTime - da - (C.outputLatency || C.baseLatency || 0); if (t < 0) return T.inizio || 0; t += T.inizio || 0; return t < T.giunta ? t : T.giunta + (t - T.giunta) % T.durata; }
  function abbassa(si, ferma) { if (temaF) { temaG.gain.cancelScheduledValues(C.currentTime); temaG.gain.setTargetAtTime(ferma ? 0.00001 : si ? FORTE * 0.35 : FORTE, C.currentTime, si ? 0.05 : 0.35); } }      // "ferma": la musica del menu tace del tutto finche' parla Etapo
  // ---------- voci registrate ----------
  // voci registrate: voce('johan', 'vince') la fa partire e abbassa la musica; se non c'e' ancora risponde false
  const pronte = {}; let parla = null, diChi = '', finisce = 0;
  function zitto() { if (parla) { try { parla.stop(); } catch (e) {} parla = null; } }
  function voce(id, q, ritardo) { const b = C && (pronte[id + '-' + q] || id === 'arbi' && q !== 'inizio' && pronte['arbi-scelta']);      // Arbi dice "Arbi Arbi" in ogni mossa
    if (!b) return false; const resta = finisce - C.currentTime;
    if (q === 'vince' && parla && diChi === id && resta > 0 && resta < 1.6) { const ora = parla; setTimeout(function () { if (parla === ora || !parla) voce(id, q); }, resta * 1000 + 60); return true; }   // lo lascia finire di parlare
    zitto(); taci(id); finisce = C.currentTime + b.duration + (ritardo || 0); const n = C.createBufferSource(); n.buffer = b; n.connect(uscita); n.start(C.currentTime + (ritardo || 0)); parla = n; diChi = id; SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(id + '-' + q); basso.gain.setTargetAtTime(0.06, C.currentTime, 0.1); abbassa(true, id === 'etapo' && (q === 'menu' || q === 'scelta')); n.onended = function () { if (parla === n || !parla) abbassa(false); if (parla === n || !parla) basso.gain.setTargetAtTime(0.32, C.currentTime, 0.3); if (parla === n) parla = null; }; return true; }
  // versi brevi: uno a caso, mai lo stesso due volte di fila, con l'intonazione appena diversa
  const ultimo = {};
  function verso(id, quando) { if (parla && diChi === id) return true; const L = Object.keys(pronte).filter(function (k) { return k.indexOf(id + '-verso') === 0 && k !== ultimo[id]; }); if (!C || !L.length) return false; const k = L[Math.floor(Math.random() * L.length)]; ultimo[id] = k; const n = C.createBufferSource(), g = C.createGain(); n.buffer = pronte[k]; n.playbackRate.value = 0.96 + Math.random() * 0.08; g.gain.value = VERSI; n.connect(g); g.connect(uscita); n.start(C.currentTime + (quando || 0)); SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(k); return true; }
  // un grido corto sopra il resto, senza abbassare la musica: se finisce con un numero mancante ne sceglie uno a caso, mai lo stesso due volte
  function grido(id, q, forte) { if (!C || parla && diChi === id) return false; let k = id + '-' + q; if (!pronte[k]) { const L = Object.keys(pronte).filter(function (x) { return x.indexOf(k) === 0 && x !== ultimo[k]; }); if (!L.length) return false; const x = L[Math.floor(Math.random() * L.length)]; ultimo[k] = x; k = x; } const n = C.createBufferSource(), g = C.createGain(); n.buffer = pronte[k]; g.gain.value = forte || VERSI; n.connect(g); g.connect(uscita); n.start(); SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(k); return true; }
  // versi in fila: uno per ogni colpo della combo; il colpo finale alterna gli ultimi due
  const finale = {};
  function combo(id, n) { let q = id + '-combo' + (pronte[id + '-combo5'] ? n % 5 + 1 : n < 2 ? n + 1 : 3 + ((finale[id] = (finale[id] || 0) + 1) % 2 ? 0 : 1)); if (C && !pronte[q]) q = id + '-combo3'; const b = C && pronte[q]; if (!b) return false; if (parla && diChi === id) return true; const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = VERSI; s.connect(g); g.connect(uscita); s.start(); SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(q); return true; }
  // La Patatrakasa parla mentre picchia: un discorso solo, che va avanti di un pezzo a ogni colpo e riprende sempre da dove si era fermato, anche se lo interrompono
  const DISCORSI = { patryk: [[0.0, 1.25], [1.25, 1.673], [2.923, 0.981], [3.904, 1.388], [5.292, 0.767], [6.059, 1.536], [7.595, 2.02], [9.615, 1.571], [11.186, 1.283], [12.469, 1.646], [14.114, 1.015], [15.13, 0.828], [15.957, 1.963]] }, dico = {};
  function parlotta(id) {
    const b = C && pronte[id + '-discorso'], L = DISCORSI[id]; if (!b || !L) return false; if (parla && diChi === id) return true;
    const d = dico[id] || (dico[id] = { pos: 0, fine: 0, nodi: [] }), t = C.currentTime; if (d.fine - t > 0.9) return true;
    const tutto = L[L.length - 1][0] + L[L.length - 1][1]; if (d.pos > tutto - 0.3) d.pos = 0;
    let q = 0; while (q < L.length - 1 && L[q][0] + L[q][1] - d.pos < 0.6) q++;
    const dura = L[q][0] + L[q][1] - d.pos, da = Math.max(t, d.fine), n = C.createBufferSource(), g = C.createGain(); n.buffer = b; g.gain.value = VERSI; n.connect(g); g.connect(uscita); n.start(da, d.pos, dura); n.g = g; n.da = da; n.pos = d.pos; n.fine = da + dura; d.nodi.push(n); d.fine = da + dura; d.pos += dura; n.onended = function () { d.nodi = d.nodi.filter(function (x) { return x !== n; }); };
    SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(id + '-discorso ' + n.pos.toFixed(1) + '-' + d.pos.toFixed(1)); return true;
  }
  function taci(id) { Object.keys(dico).forEach(function (k) { if (id && k !== id) return; const d = dico[k], t = C.currentTime, m = d.nodi.filter(function (n) { return n.fine > t; })[0]; if (m) d.pos = m.pos + Math.max(0, t - m.da); d.fine = 0; d.nodi.forEach(function (n) { n.g.gain.setTargetAtTime(0.0001, t, 0.03); try { n.stop(t + 0.15); } catch (e) {} }); d.nodi = []; }); }
  // Von respira forte: un respiro diverso a ogni colpo, in ordine. Se il colpo dopo arriva prima, quello vecchio sfuma
  // Arbi picchia una lettera alla volta: A, R, B, I e poi da capo, anche tra una combo e l'altra
  const LETTERE = [[0.22, 0.36], [0.64, 0.23], [0.86, 0.13], [0.97, 0.13], [1.07, 0.2], [1.24, 0.14], [1.36, 0.17], [1.52, 0.4]]; let quale = 0, ultimaL = null;
  function lettera(id) { const b = C && id === 'arbi' && pronte['arbi-scelta']; if (!b) return false; if (parla && diChi === id) return true; const t = C.currentTime, l = LETTERE[quale], n = C.createBufferSource(), g = C.createGain(); if (ultimaL) { ultimaL.gain.cancelScheduledValues(t); ultimaL.gain.setTargetAtTime(0.0001, t, 0.012); }
    n.buffer = b; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(VERSI, t + 0.008); g.gain.setValueAtTime(VERSI, t + l[1] - 0.03); g.gain.linearRampToValueAtTime(0.0001, t + l[1]); n.connect(g); g.connect(uscita); n.start(t, l[0], l[1] + 0.01); ultimaL = g; SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat('arbi-' + 'ARBI'[quale % 4]); quale = (quale + 1) % 8; return true; }
  const fiato = {};
  function respiro(id) { if (!C || !pronte[id + '-respiro1']) return false; if (parla && diChi === id) return true; const f = fiato[id] || (fiato[id] = { k: 0, n: null }), t = C.currentTime; if (f.n) { f.n.g.gain.setTargetAtTime(0.0001, t, 0.02); } if (!pronte[id + '-respiro' + (f.k + 1)]) f.k = 0; const n = C.createBufferSource(); n.buffer = pronte[id + '-respiro' + (++f.k)]; n.g = C.createGain(); n.g.gain.value = VERSI; n.connect(n.g); n.g.connect(uscita); n.start(); f.n = n; n.onended = function () { if (f.n === n) f.n = null; }; SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(id + '-respiro' + f.k); return true; }
  // un effetto registrato: suona sopra la voce, senza interromperla
  function effetto(id, q, forza, ritardo) { const b = C && pronte[id + '-' + q]; if (!b) return false; const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = forza || VERSI; s.connect(g); g.connect(uscita); s.start(C.currentTime + (ritardo || 0)); SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(id + '-' + q); return true; }
  // qualche secondo di canzone sopra la musica della battaglia, che intanto si abbassa. Senza argomenti: la ferma
  let brano = null;
  function inciso(id, q) { if (!C) return; if (brano) { const v = brano; brano = null; v.g.gain.setTargetAtTime(0.0001, C.currentTime, 0.1); setTimeout(function () { try { v.stop(); } catch (e) {} }, 500); basso.gain.setTargetAtTime(0.32, C.currentTime, 0.2); } const b = id && pronte[id + '-' + q]; if (!b) return; const n = C.createBufferSource(); n.buffer = b; n.g = C.createGain(); n.g.gain.value = 0.88; n.connect(n.g); n.g.connect(uscita); n.start(); brano = n; basso.gain.setTargetAtTime(0.0001, C.currentTime, 0.05); SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(id + '-' + q); n.onended = function () { if (brano === n) { brano = null; basso.gain.setTargetAtTime(0.32, C.currentTime, 0.4); } }; }
  // tutto quello che si sente, pronto da mettere nel video del replay
  function flusso() { if (!C || !finaleS || !C.createMediaStreamDestination) return null; if (!presaS) { presaS = C.createMediaStreamDestination(); finaleS.connect(presaS); } return presaS.stream.getAudioTracks()[0] || null; }
  return { flusso: flusso, basta: function (id) { if (parla && diChi === id) zitto(); }, parlotta: function (id) { return parlotta(id) || lettera(id) || respiro(id); }, luogo: function (n) { cielo = n === 6 ? 'cielo' : n === 7 ? 'ombra' : ''; }, get brano() { return scelta; }, set brano(k) { scelta = (k | 0) % SB.battaglie.length; }, taci: taci, inciso: inciso, scarica: scarica, apri: apri, richiudi: richiudi, preparaBattaglia: preparaBattaglia, preparaVoci: preparaVoci, battito: battito, tema: tema, punto: punto, effetto: effetto, combo: combo, grido: grido, voceSe: function (id, q) { return parla && diChi === id ? true : voce(id, q); }, sparo: function (id) { const b = C && pronte[id + '-sparo']; if (!b) return false; const n = C.createBufferSource(), g = C.createGain(); n.buffer = b; g.gain.value = VERSI; n.connect(g); g.connect(uscita); n.start(); SB.suoni.versi = (SB.suoni.versi || []).slice(-40).concat(id + '-sparo'); return true; }, verso: verso, voce: voce, zitto: zitto, get parla() { return !!parla; }, avvia: avvia, fai: fai, musica: musica, panino: panino, borbotta: function (id, d) { if (C && !muto) borbotta(id, d); }, ferma: function () { if (C) C.suspend(); }, riprendi: function () { if (C) C.resume(); },
    muta: function () { muto = !muto; if (C) uscita.gain.value = muto ? 0 : 0.8; if (muto) { molla(); sessione(false); } else sblocca(); try { localStorage.setItem('uef.muto', muto ? '1' : '0'); } catch (e) {} return muto; }, get muto() { return muto; }, get suonaPanino() { return !!fonte; } };
})();
