// ===== RETE: una sala con dentro quanti amici si vuole, e dentro la sala tanti duelli a due insieme. =====
// I messaggi passano da tre server intermedi pubblici (MQTT su WebSocket); se i due telefoni riescono a parlarsi direttamente (WebRTC) la partita passa da li', che e' piu' svelto.
SB.rete = (function () {
  if (!SB.online || !window.WebSocket) return null;
  const NODI = SB.nodi || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io/mqtt'], STUN = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  const LETTERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ', enc = new TextEncoder(), dec = new TextDecoder(), adesso = function () { return Date.now(); };
  const caso = function (n) { let s = ''; const q = crypto.getRandomValues(new Uint8Array(n)); for (let i = 0; i < n; i++) s += LETTERE[q[i] % LETTERE.length]; return s; };
  let io = caso(12), nome = '', sala = null, D = null, chiesta = null, conto = 0;
  // ---- il minimo indispensabile di MQTT 3.1.1
  function testo(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255].concat(Array.from(b)); }
  function pacco(tipo, corpo) { const t = [tipo]; let n = corpo.length; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; t.push(b); } while (n); const u = new Uint8Array(t.length + corpo.length); u.set(t); u.set(corpo, t.length); return u; }
  function nodo(url, S) {
    const N = { su: false, ws: null, prove: 0, spento: false, visto: 0 }; let buf = new Uint8Array(0), giro = 0;
    function apri() {
      if (N.spento) return; let w; try { w = new WebSocket(url, 'mqtt'); } catch (e) { return; } N.ws = w; w.binaryType = 'arraybuffer'; buf = new Uint8Array(0); N.visto = adesso();
      const lento = setTimeout(function () { if (!N.su) w.close(); }, 9000);
      w.onopen = function () { w.send(pacco(0x10, [0, 4, 77, 81, 84, 84, 4, 0x06, 0, 40].concat(testo('uef' + caso(14)), testo(S.base + 'p'), testo(JSON.stringify({ id: io, via: 1 }))))); };
      w.onmessage = function (e) {
        N.visto = adesso(); const d = new Uint8Array(e.data), u = new Uint8Array(buf.length + d.length); u.set(buf); u.set(d, buf.length); buf = u;
        for (;;) { if (buf.length < 2) return; let n = 0, m = 1, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; n += (b & 127) * m; m *= 128; } while (b & 128 && i < 5); if (n > 65536) { w.close(); return; } if (buf.length < i + n) return; const tipo = buf[0] >> 4, q = buf[0] >> 1 & 3, c = buf.slice(i, i + n); buf = buf.slice(i + n);
          if (tipo === 2) { if (c[1]) { w.close(); return; } w.send(pacco(0x82, [0, 1].concat(testo(S.base + 'p'), [0], testo(S.base + 'm/' + io), [0]))); }
          else if (tipo === 9) { if (c[2] > 2 || c[3] > 2) { w.close(); return; } clearTimeout(lento); N.su = true; N.prove = 0; S.collegato(); }
          else if (tipo === 3) { const l = c[0] * 256 + c[1], k = 2 + l + (q ? 2 : 0); let o; try { o = JSON.parse(dec.decode(c.subarray(k))); } catch (x) { continue; } if (o && typeof o === 'object') try { S.arrivo(dec.decode(c.subarray(2, 2 + l)), o); } catch (x) { console.warn(x); } } }
      };
      w.onclose = function () { clearTimeout(lento); if (N.ws !== w) return; N.su = false; N.ws = null; if (!N.spento) setTimeout(apri, Math.min(8000, 700 * Math.pow(1.6, N.prove++))); };
    }
    N.manda = function (tema, s) { if (N.su && N.ws.readyState === 1) { N.ws.send(pacco(0x30, testo(S.base + tema).concat(Array.from(enc.encode(s))))); return true; } return false; };
    N.batti = function () { if (N.su && adesso() - N.visto > 45000) N.ws.close(); else if (N.su && ++giro % 15 === 0) N.ws.send(new Uint8Array([0xc0, 0])); };
    N.spegni = function () { N.spento = true; const w = N.ws; if (w) setTimeout(function () { try { if (w.readyState === 1) w.send(new Uint8Array([0xe0, 0])); w.close(); } catch (e) {} }, 250); };
    apri(); return N;
  }
  // ---- la sala
  function spargi(tema, o) { if (!sala) return false; const s = JSON.stringify(o); let si = false; sala.nodi.forEach(function (n) { if (n.manda(tema, s)) si = true; }); return si; }
  function eccomi() { spargi('p', { id: io, nome: nome, v: SB.versione, st: D ? 1 : 0, k: D ? D.k : '', con: D ? D.nome : '' }); }
  function elenco() { if (!sala) return; const L = []; sala.gente.forEach(function (g) { L.push({ id: g.id, nome: g.nome, occupato: !!g.st, con: g.con, diversa: g.v !== SB.versione }); }); L.sort(function (a, b) { return a.nome < b.nome ? -1 : a.nome > b.nome ? 1 : a.id < b.id ? -1 : 1; }); sala.f({ t: 'sala', altri: L, chiesta: chiesta ? chiesta.id : '' }); }
  const corto = function (s) { return String(s === undefined ? '' : s).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 14); };
  function presenza(o) {
    if (typeof o.id !== 'string' || o.id === io) return; const g = sala.gente.get(o.id);
    if (o.via) { if (o.via === 2) { if (g) { sala.gente.delete(o.id); if (chiesta && chiesta.id === o.id) chiesta = null; elenco(); } if (D && D.id === o.id) perso('uscito'); } else if (g) g.scade = Math.min(g.scade, adesso() + 6000); return; }
    if (!g && sala.gente.size >= 24) return;
    const n = { id: o.id, nome: corto(o.nome) || 'Senza nome', v: o.v, st: o.st ? 1 : 0, con: corto(o.con), scade: adesso() + 14000 }; sala.gente.set(o.id, n);
    if (D && D.id === o.id && o.k !== D.k && adesso() - D.nato > 7000) perso('uscito');
    if (!g) setTimeout(eccomi, 100 + Math.random() * 500); if (!g || g.nome !== n.nome || g.st !== n.st || g.con !== n.con || g.v !== n.v) elenco();
  }
  function entra(codice, chi, f) {
    esci(); nome = corto(chi) || 'Giocatore'; const S = sala = { codice: codice, f: f, gente: new Map(), nodi: [], base: 'ultimate-etapic-fighters/2/' + codice + '/', pronta: false, visti: new Set(), nata: adesso() };
    S.collegato = function () { if (sala !== S) return; eccomi(); if (!S.pronta) { S.pronta = true; f({ t: 'dentro', codice: codice }); elenco(); } };
    S.arrivo = function (tema, o) {
      if (sala !== S) return; if (tema.slice(-2) === '/p') { presenza(o); return; } if (typeof o.da !== 'string' || typeof o.c !== 'number') return;
      const u = o.da + o.c; if (S.visti.has(u)) return; S.visti.add(u); if (S.visti.size > 600) { const it = S.visti.values(); for (let i = 0; i < 300; i++) S.visti.delete(it.next().value); } posta(o);      // lo stesso messaggio arriva da tutti e due i server: vale una volta sola
    };
    S.nodi = NODI.map(function (u) { return nodo(u, S); });
    S.orologio = setInterval(function () {
      const t = adesso(); S.giri = (S.giri || 0) + 1; S.nodi.forEach(function (n) { n.batti(); }); if (S.giri % 4 === 0) eccomi(); let via = false; S.gente.forEach(function (g, k) { if (g.scade < t) { S.gente.delete(k); via = true; } }); if (via) elenco();
      if (!S.pronta && t - S.nata > 14000 && !S.detto) { S.detto = true; f({ t: 'guasto' }); }
      if (chiesta) { if (t - chiesta.nata > 25000) { const c = chiesta; chiesta = null; posta1(c.id, { t: 'annulla', k: c.k }); f({ t: 'no', nome: c.nome, perche: 'tempo' }); elenco(); } else if (S.giri % 2 === 0) posta1(chiesta.id, { t: 'sfida', k: chiesta.k, nome: nome }); }
      if (D) cura(t);
    }, 1000);
  }
  function esci() { if (!sala) return; lascia(); if (chiesta) { posta1(chiesta.id, { t: 'annulla', k: chiesta.k }); chiesta = null; } spargi('p', { id: io, via: 2 }); clearInterval(sala.orologio); sala.nodi.forEach(function (n) { n.spegni(); }); sala = null; io = caso(12); }
  function posta1(a, o) { o.da = io; o.c = ++conto; return spargi('m/' + a, o); }
  // ---- le sfide
  function sfida(id) { const g = sala && sala.gente.get(id); if (!g || D) return; if (chiesta) posta1(chiesta.id, { t: 'annulla', k: chiesta.k }); chiesta = { id: id, nome: g.nome, k: caso(8), nata: adesso() }; posta1(id, { t: 'sfida', k: chiesta.k, nome: nome }); elenco(); }
  function ritira() { if (!chiesta) return; posta1(chiesta.id, { t: 'annulla', k: chiesta.k }); chiesta = null; elenco(); }
  function accetta(id, k) { const g = sala && sala.gente.get(id); if (!g || D) return; if (chiesta && chiesta.id !== id) posta1(chiesta.id, { t: 'annulla', k: chiesta.k }); chiesta = null; duello(id, g.nome, k, 1); }
  function rifiuta(id, k) { if (sala) { sala.gia = k; posta1(id, { t: 'no', k: k }); } }
  function posta(o) {
    if (D && o.k === D.k && o.da === D.id) { ricevuto(o); return; }
    if (chiesta && o.k === chiesta.k && o.da === chiesta.id) { const c = chiesta; if (o.t === 'no') { chiesta = null; sala.f({ t: 'no', nome: c.nome, perche: o.p ? 'occupato' : '' }); elenco(); return; } chiesta = null; duello(c.id, c.nome, c.k, 0); ricevuto(o); return; }
    if (o.t === 'sfida' && typeof o.k === 'string') { if (D) { posta1(o.da, { t: 'no', k: o.k, p: 1 }); return; } if (sala.gia === o.k) return; if (chiesta && chiesta.id === o.da) { if (io > o.da) accetta(o.da, o.k); return; } if (!sala.gente.has(o.da)) return; sala.f({ t: 'sfidato', id: o.da, k: o.k, nome: sala.gente.get(o.da).nome }); return; }
    if (o.t === 'annulla') sala.f({ t: 'annullata', id: o.da, k: o.k });
  }
  // ---- il duello: messaggi importanti numerati e ripetuti finche' l'altro non conferma, tasti mandati e basta
  const LEGGERI = { i: 1, h: 1, p: 1, q: 1, manca: 1 };
  function duello(id, suo, k, chi) { D = { id: id, nome: suo, k: k, io: chi, fuori: [], n: 0, letto: 0, attesa: new Map(), ultimo: adesso(), nato: adesso(), giri: [], giro: 0, via: null }; eccomi(); elenco(); sala.f({ t: 'aperto', io: chi, nome: suo }); if (D && D.k === k) { batti(); diretto(); } }
  function spedisci(o, tutte) { const v = D; if (!v) return; const s = v.via; if (s && s.readyState === 'open') try { s.send(JSON.stringify(o)); if (!tutte) return; } catch (e) {} posta1(v.id, o); }
  function manda(m, tutte) { if (!D) return false; if (LEGGERI[m.t]) { spedisci({ k: D.k, m: m }, tutte); return true; } const o = { k: D.k, n: ++D.n, m: m }; D.fuori.push(o); spedisci(Object.assign({ l: D.letto }, o)); return true; }
  function batti() { manda({ t: 'p', o: adesso() }); }
  function cura(t) { if (t - D.ultimo > 35000) { perso('muto'); return; } batti(); D.fuori.slice(0, 6).forEach(function (o) { spedisci(Object.assign({ l: D.letto }, o)); }); }
  function ricevuto(o) {
    const v = D, m = o.m; v.ultimo = adesso(); if (o.l !== undefined) v.fuori = v.fuori.filter(function (q) { return q.n > o.l; }); if (!m || typeof m !== 'object') return;
    if (o.n === undefined) {
      if (m.t === 'p') { spedisci({ k: v.k, l: v.letto, m: { t: 'q', o: m.o } }); return; }
      if (m.t === 'q') { const r = adesso() - m.o; if (r >= 0 && r < 5000) { v.giri.push(r); if (v.giri.length > 8) v.giri.shift(); const s = v.giri.slice().sort(function (x, y) { return x - y; }); v.giro = s[0]; } return; }
      if (LEGGERI[m.t]) sala.f(m); return;
    }
    if (o.n > v.letto && o.n < v.letto + 200) v.attesa.set(o.n, m); spedisci({ k: v.k, l: v.letto + (o.n === v.letto + 1 ? 1 : 0), m: { t: 'q', o: 0 } });
    while (D === v && v.attesa.has(v.letto + 1)) { const q = v.attesa.get(++v.letto); v.attesa.delete(v.letto); if (q.t === '_s') segnale(v, q); else if (q.t === 'addio') { perso('uscito'); return; } else if (['aperto', 'chiuso', 'sala', 'dentro', 'guasto', 'sfidato', 'annullata', 'no'].indexOf(q.t) < 0) sala.f(q); }
  }
  function stacca() { const v = D; if (!v) return; D = null; if (v.pc) setTimeout(function () { try { v.pc.close(); } catch (e) {} }, 400); eccomi(); }
  function perso(perche) { if (!D) return; const n = D.nome; stacca(); sala.f({ t: 'chiuso', perche: perche, nome: n }); elenco(); }
  function lascia() { if (!D) return; const o = { k: D.k, n: ++D.n, m: { t: 'addio' } }; spedisci(o); if (D.via) posta1(D.id, Object.assign({}, o)); stacca(); elenco(); }
  // ---- la via diretta, se le due reti lo permettono
  function diretto() {
    if (SB.senzaDiretto || !window.RTCPeerConnection) return; const v = D; let pc; try { pc = v.pc = new RTCPeerConnection({ iceServers: STUN }); } catch (e) { return; } v.ghiaccio = [];
    const canale = function (c) { v.canale = c; c.onopen = function () { if (D === v) { v.via = c; v.giri = []; batti(); } }; c.onclose = function () { if (v.via === c) { v.via = null; v.giri = []; } }; c.onmessage = function (e) { if (D !== v) return; let o; try { o = JSON.parse(e.data); } catch (x) { return; } if (o && o.k === v.k) ricevuto(o); }; };
    pc.onicecandidate = function (e) { if (D === v && e.candidate) manda({ t: '_s', c: e.candidate.toJSON() }); }; pc.ondatachannel = function (e) { canale(e.channel); };
    pc.onconnectionstatechange = function () { if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected') v.via = null; else if (pc.connectionState === 'connected' && v.canale && v.canale.readyState === 'open' && !v.via) { v.via = v.canale; v.giri = []; } };
    if (v.io === 0) { canale(pc.createDataChannel('tasti', { ordered: false, maxRetransmits: 0 })); pc.createOffer().then(function (d) { return pc.setLocalDescription(d); }).then(function () { if (D === v) manda({ t: '_s', d: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } }); }).catch(function () {}); }
  }
  function segnale(v, m) {
    const pc = v.pc; if (!pc) return; const no = function () {};
    if (m.d) pc.setRemoteDescription(m.d).then(function () { v.ghiaccio.splice(0).forEach(function (c) { pc.addIceCandidate(c).catch(no); }); if (m.d.type === 'offer') return pc.createAnswer().then(function (d) { return pc.setLocalDescription(d); }).then(function () { if (D === v) manda({ t: '_s', d: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } }); }); }).catch(no);
    else if (m.c) { if (pc.remoteDescription) pc.addIceCandidate(m.c).catch(no); else v.ghiaccio.push(m.c); }
  }
  addEventListener('pagehide', function () { if (sala) { if (D) { const o = { k: D.k, n: ++D.n, m: { t: 'addio' } }; spedisci(o); } spargi('p', { id: io, via: 2 }); } });
  addEventListener('pageshow', function (e) { if (e.persisted && sala) eccomi(); }); document.addEventListener('visibilitychange', function () { if (!document.hidden && sala) eccomi(); });
  return { nuovoCodice: function () { return caso(4); }, entra: entra, esci: esci, sfida: sfida, ritira: ritira, accetta: accetta, rifiuta: rifiuta, manda: manda, lascia: lascia, get codice() { return sala ? sala.codice : ''; }, get giro() { return D ? D.giro : 0; }, get diretto() { return !!(D && D.via && D.via.readyState === 'open'); }, get dentro() { return !!sala; } };
})();
