// ===== MOTORE: le regole del combattimento, senza grafica. Avanza a passi fissi di 1/60 di secondo. =====
// Stessi tasti e stesso seme = stessa partita: su questo si reggono l'online e il replay. Percio' qui niente Math.random, niente
// orologi e niente che dipenda dal telefono. Quello che succede finisce in P.ev, e vista e suoni lo leggono da li'.
window.SB = window.SB || {};
// le due strofe di Kiai, coi tempi della sua voce: o le chiude tutte in rima, o sbaglia l'ultima. t = quando parte la parola, m = quanto pesa
SB.STROFE = {
  rima: { fine: 4.95, barre: [{ t: 0.95, m: 1, parola: 'PEPPINA' }, { t: 1.75, m: 1.5, parola: 'COCAINA' }, { t: 2.95, m: 1.5, parola: 'MATTINA' }, { t: 3.7, m: 2, parola: 'PECORINA' }, { t: 4.25, m: 2, parola: 'STUPIDINA' }],
    testo: [[0.2, 'Il caffè della Peppina,', 950], [1.15, 'non con la cocaina,', 1150], [2.35, 'tua madre la mattina', 800], [3.15, 'sempre a pecorina,', 1000], [4.2, 'stupidina!', 1000]] },
  stonata: { fine: 4.45, barre: [{ t: 0.8, m: 1, parola: 'BALLARE' }, { t: 1.2, m: 1, parola: 'TARANTELLA' }, { t: 2.5, m: 1, parola: 'ASCOLTANDO' }, { t: 3.25, m: 1, parola: 'TARANTINO' }],
    testo: [[0.2, 'Mi becchi a ballare la tarantella,', 1600], [1.8, 'invece sto ascoltando', 1400], [3.2, 'Tarantino.', 1200]] }
};

SB.LOTTATORI = {
  genos:   { nome: 'Genos',   vel: 8, des: 11, forza: 3,  int: 15, car: 19, res: 10, mana: 17, vita: 95,  cm: 178, mira: 0.5, vittoria: 9.4, portata: 1.25,  peso: 1.08, fragile: 0.972, mano: 0.785, duro: 1.09, ama: [0.8, 0.7, 1.8], tiro: 'raggio', spara: 1.9, ricarica: 2.4, lontano: 0.4,
             speciale: 'Colonia di formiche', avanti: 'Ambra', ultimate: 'Tuttogiallo', sotto: 'Ombrello, orologio e formiche' },
  herzeg:  { nome: 'Herzeg',  vel: 9, des: 8,  forza: 17, int: 15, car: 5,  res: 16, mana: 3,  vita: 135, cm: 190, portata: 1.2,  peso: 1.36, fiato: 2.6, fragile: 1.163, mano: 0.531, mezza: true, duro: 0.88, ama: [1.3, 0.3, 0.7], tiro: null,
             speciale: 'Metodo di pagamento', avanti: 'Patria', ultimate: 'La macchina speciale', sotto: 'Bandiera, pugni e una macchina' },
  johan:   { nome: 'Johan',   vel: 6, des: 6,  forza: 10, int: 17, car: 18, res: 8, mana: 14, vita: 105, cm: 181, vittoria: 5.6, portata: 1.18, peso: 0.87, fragile: 0.971, mano: 1.081, mira: 1.1, duro: 1.03, ama: [0.9, 1, 1], tiro: 'laser',
             speciale: 'Braccio di Lego', avanti: 'Lego in culo', ultimate: 'Etapitron 3000', sotto: 'Scienziato, robot e pistola laser' },
  cappels: { nome: 'Cappels', vel: 7, des: 6,  forza: 9, int: 12, car: 17, res: 13,  mana: 11, vita: 125, cm: 181, calma: true, portata: 1.2, peso: 0.92, fragile: 0.939, mano: 1.291, ama: [1, 0.9, 1], tiro: null,
             speciale: 'Testa calda che mi gira', avanti: 'Extrabeat', ultimate: 'Il panino', sotto: 'Metrica, panino e una canna gigante' },
  ricky:   { nome: 'Ricky',   vel: 7, des: 11,  forza: 12, int: 11, car: 8,  res: 11, mana: 15, vita: 115, cm: 180, portata: 1.25, peso: 1.05, fragile: 1.007, mano: 0.764, duro: 1.13, ama: [1.1, 0.8, 0.9], tiro: 'schizzo',
             speciale: 'Tavolozza', avanti: 'Chiamo ammio cuggino', ultimate: 'Capolavoro', sotto: 'Pennello, colore e un cugino' },
  emma:    { nome: 'Emma',    vel: 12, des: 15, forza: 9, int: 10, car: 10, res: 12, mana: 10, vita: 100, cm: 168, portata: 1.1, peso: 1, fragile: 1.002, mano: 0.848, duro: 0.92, ama: [1.1, 0.7, 0.8], tiro: 'unghia',
             speciale: 'Smalto fresco', avanti: 'Colpo alle spalle', ultimate: 'Manicure completa', sotto: 'Pelle nera e unghie affilate' },
  arbi:    { nome: 'Arbi',    vel: 14, des: 12, forza: 4, int: 2, car: 18, res: 5, mana: 15, vita: 90, cm: 188, portata: 3.8, peso: 0.7, fiato: 0.6, fragile: 0.735, mano: 2.25, ama: [1.2, 0.8, 0.6], tiro: null,
             speciale: 'Adesso ti spiego', avanti: "C'est Facil", ultimate: 'Il potere della bike life', sotto: 'La faccia arriva dappertutto' },
  patryk:  { nome: 'La Patatrakasa', vel: 9, des: 13, forza: 5, int: 9, car: 4, res: 8, mana: 12, vita: 95, cm: 178, portata: 1.18, peso: 1, fragile: 0.784, mano: 1.781, barra: 0.35, ama: [1.1, 0.7, 0.9], tiro: null, shot: { vel: 3, forza: 4, car: 4 },
             scambio: true, speciale: 'Coltellino svizzero', avanti: 'Cicchetto', ultimate: 'UAHUUUU', sotto: 'Timido, finché non beve' },
  von:     { nome: 'Von', vel: 8, des: 8, forza: 2, int: 20, car: 19, res: 8, mana: 18, vita: 95, cm: 169, vittoria: 5.3, portata: 1.24, peso: 1, fragile: 0.832, mano: 1.505, duro: 1.06, ama: [1.1, 0.8, 0.9], tiro: null,
             speciale: 'Bomba Maradona', avanti: 'Speed', ultimate: 'Bibbia Etapica', sotto: 'Artificiere in bianco e nero' },
  // Lorenza: solo calci, e i colpi alti ogni tanto le passano sopra ("bassa" e' la probabilita')
  lorenza: { nome: 'Lorenza', vel: 13, des: 14, forza: 4, int: 4, car: 11, res: 11, mana: 20, vita: 85, cm: 150, portata: 1.12, peso: 1, fragile: 0.849, mano: 1.522, duro: 1.1, bassa: 0.2, ama: [1.1, 0.9, 0.8], tiro: null,
             speciale: 'Quante volte', avanti: 'Festa a sorpresa', ultimate: 'Urli ripetuti', sotto: 'Piccola, rumorosa e instancabile' },
  // Kiai: karate veloce e palline che scoppiano
  kiai:    { nome: 'Kiai', vel: 15, des: 17, forza: 6, int: 11, car: 16, res: 5, mana: 10, vita: 90, cm: 177, calma: true, vittoria: 5, portata: 1.22, peso: 1, fragile: 0.802, mano: 1.585, finale: 0.13, ama: [1, 0.8, 1.2], tiro: null,
             speciale: 'Freestyle', avanti: 'Giocoleria pericolosa', ultimate: 'È qua la festa?', sotto: 'Karateka, giocoliere e rime taglienti' },
  // Peter: pistola da lontano, machete da vicino
  peter:   { nome: 'Peter', vel: 13, des: 16, forza: 8, int: 12, car: 12, res: 7, mana: 11, vita: 100, cm: 190, vittoria: 5.2, mira: 1.2, portata: 1.25, peso: 1, fragile: 1.112, mano: 0.616, ama: [1.1, 0.8, 0.9], tiro: 'sparo',
             speciale: 'Kalash bosniaco', avanti: 'Lanciafiamme Homemade', ultimate: 'Raffica di ragnatele', sotto: 'Alto, svelto e armato male' },
  // Kevin: spadate di rame e schiaffoni, uno dopo l'altro
  kevin:   { nome: 'Kevin', vel: 8, des: 11, forza: 15, int: 5, car: 16, res: 8, mana: 8, vita: 110, cm: 178, vittoria: 5, portata: 1.24, peso: 1.04, fragile: 1.028, mano: 0.717, ama: [1.2, 0.8, 1], tiro: null,
             speciale: 'Calvin Klein', avanti: 'Calci nel culo', ultimate: 'Tempesta di rame', sotto: 'Spada di rame e schiaffoni' },
  // Victor: portatile, cioccolatini e slot. Lento, ma il Carisma fa tutto il lavoro
  victor:  { nome: 'Victor', vel: 6, des: 5, forza: 7, int: 5, car: 18, res: 11, mana: 13, vita: 125, cm: 172, calma: true, vittoria: 5.2, portata: 1.2, peso: 0.835, fragile: 0.81, mano: 1.6, ama: [1.1, 0.9, 0.9], tiro: null,
             speciale: 'Frate ce li hai mille euro?', avanti: 'Scatola di cioccolatini', ultimate: 'Jackpot', sotto: 'Portatile, cioccolatini e slot' },
  // Etapo: il creatore dell'universo etapico. Non tocca terra, e si sblocca solo battendolo nella finale del Torneo
  etapo:   { nome: 'Etapo', vel: 8, des: 8, forza: 12, int: 19, car: 18, res: 10, mana: 17, vita: 115, cm: 185, vola: true, vittoria: 5.4, portata: 1.24, peso: 1, fragile: 1.121, mano: 0.499, ama: [1, 0.9, 1], tiro: null,
             speciale: 'Onniscenza', avanti: 'Arma dei fedeli', ultimate: 'La Rivelazione del Gran Zebb', sotto: 'Creatore dell\'universo etapico' },
  // Mubarak: capo delle ombre, boss del Torneo delle Ombre
  mubarak: { nome: 'Mubarak', vel: 12, des: 18, forza: 18, int: 8, car: 4, res: 18, mana: 9, vita: 120, cm: 185, vittoria: 5.2, portata: 1.3, combo: 0.84, peso: 1.48, fiato: 1.9, fragile: 1.43, mano: 0.344, ama: [1.2, 0.5, 0.9], tiro: null,
             speciale: 'Zi Zi Zi', avanti: 'Ce l\'hai cendino?', ultimate: 'Tramando nelle ombre', sotto: 'Capo delle ombre, senza cendino' }
};

SB.motore = (function () {
  const DT = 1 / 60, MURO = 4.4, SEPARA = 3.9, BATTITO = 60 / 124;      // il battito della musica: durante il gioco lo detta la canzone (P.quarto, P.scarto)
  const SCALA = [0, 1, 2, 3, 3.7, 4.4, 4.9];          // quanto vale una combo di 1, 2, 3... colpi
  const POTENZA = 0.8;                                    // taratura generale dei danni (pugni e parole insieme)
  // T = i tempi che tengono alla pari pugni e parole (provati facendo giocare il computer contro sé stesso)
  const T = SB.TEMPI = { guizzo: 0.2, guizzoV: 7.6, guizzoPausa: 0.55, doppio2: 0.27, frase: 0.42, fraseFine: 0.6, frasePausa: 3.5, insulto: 0.45, calcio0: 4.5, calcio1: 0.75, gamba: 1.25, perfetta: 0.17, volante: 0.95, spazzata: 0.6, spazzato: 0.75, arena: 9, steso: 1.7, lancetta: 0.39, lego: 16, legoR: 0.62, patria: 0.6, patriaT: 8, raggioPatria: 1.7, extra: 0.3, ambra: 1.4, formiche: 24, morsi: 1.7, raggione: 0.6, tavolozza: 9.4, brucia: 4, cura: 2.6, cugino: 20, smalto: 8.6, coltello: 28, rabbia: 7.3, sbaglia: 0.8, lungo: 1.45, lungoPausa: 0.55, daLontano: 0.75, facil: 15, canto: 2.2, sanguina: 4, spalle: 13, doppio: 1.5, comboPausa: 0.85, riparo: 1.3, nero: 2.6, speed: 15, bomba: 24, spinta: 7.5, fondo: 8, pugno: 0.3, lacrima: 7.6, acido: 6, acidoT: 2.4, festa: 17, barra: 6.6, palla: 10, sballo: 14, fiamma: 2.5, kalash: 4, braccio: 4.5, scheggia: 0.16, pedatone: 17, polvere: 10, fiacco: 3, ascia: 20, zebb: 1.1, raggioZebb: 1.1, rivela: 1.2, zizi: 46, cendino: 16, canna: 15, furia: 5, ebbro: 0.06, shot2: 0.75, shot3: 1, demone: 2.75, dolce: 4, zucchero: 0.3, furto: 7, mille: 20, offesa: 3, slot: 10, slotCura: 22, scoperto: 3, confusione: 3.1 };
  const C = SB.LOTTATORI, BOSS = {};

  function lottatore(i, id) {
    return { i: i, id: id, base: C[id], x: i ? 1.5 : -1.5, y: 0, z: 0, vx: 0, vy: 0, lato: i ? -1 : 1, st: 'fermo', t: 0, passo: 0,
      n: 0, shot: 0, righe: 0, copia: '', ultima: '', punto: 0, fila: 0, salvo: false, tEvita: 0, coda: false, aTempo: false, ritmo: 0, vita: C[id].vita, spec: C[id].barra || 0.12 + 0.02 * C[id].mana, ulti: true, evitata: false,
      cdTiro: 0, cdParola: 0, cdCalcio: 0, guizzo: 0, guizzoV: 0, cdGuizzo: 0, toccoM: 0, toccoV: 0, toccoT: 0, asta: null, tinta: 0, brucia: 0, acido: 0, dolce: 0, furto: 0, furtoV: 0, scoperto: 0, sanguina: 0, rabbia: 0, fiacco: 0, formiche: 0, lungo: false, paraT: 9, paraVecchia: 9, stordito: 0, fin: '', colpito: false, cdColpo: 0, lento: 0, confuso: 0, bagnato: 0, asciutto: 0, inv: 0, para: false, durata: 0, colpiPresi: 0,
      buff: { car: 0, res: 0, forza: 0, vel: 0, t: 0, tipo: '' } };
  }

  function crea(a, b, arena, seme, boss, da) {
    let s = (seme || 1) >>> 0;
    const caso = function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const P = { boss: boss || false, ids: [a, b], arena: arena || 0, quarto: BATTITO, scarto: 0, round: 1, vinti: [0, 0], shot: [0, 0], righe: [0, 0], ev: [], onde: [], caso: caso };
    if (da) { P.round = da.round; P.vinti = da.vinti.slice(); P.shot = da.shot.slice(); P.righe = da.righe.slice(); }      // online: il round riparte pari su tutti e due i telefoni
    inizia(P);
    return P;
  }
  function inizia(P) {
    P.f = [lottatore(0, P.ids[0]), lottatore(1, P.ids[1])]; P.f.forEach(function (F, i) { F.shot = P.shot[i]; F.righe = P.righe[i]; });      // gli shot bevuti restano per tutta la partita
    if (P.boss) { const F = P.f[1]; F.base = Object.assign({}, F.base, BOSS); F.base.vita = Math.round(C[F.id].vita * (P.boss === 2 ? 1.5 : 1.35)); F.base.mano = C[F.id].mano * (P.boss === 2 ? 1.2 : 1.1); F.vita = F.base.vita; F.spec = Math.max(F.spec, 0.6); }      // il boss del Torneo: piu' vita, colpi piu' pesanti
    P.lego = []; P.spine = []; P.bombe = []; P.lacrime = []; P.pacchi = []; P.palle = []; P.formiche = []; P.um = null; P.premuto = false; P.cugino = null; P.zio = null; P.t = 0; P.tempo = 99; P.fase = 'intro'; P.tf = 0; P.onde = []; P.vincitore = -1; P.finePosa = 0; P.evento = null; P.evT = 0;
    P.ev.push({ e: 'round', n: P.round });
  }

  const FURTO = ['vel', 'des', 'forza', 'int', 'car', 'res', 'mana'];
  // sopra le potenze di sempre: i cioccolatini di Victor raddoppiano Carisma e Mana, i mille euro spostano 2 punti da un lottatore all'altro
  const stat = function (F, k) { const v = F.base[k] + (F.buff.t > 0 ? (F.buff[k] || 0) : 0) + (F.shot ? F.shot * (F.base.shot[k] || 0) : 0) + (F.dolce > 0 && (k === 'car' || k === 'mana') ? F.base[k] : 0) + (F.furto > 0 ? 2 * F.furtoV : 0); return v > 0 ? v : 0; };
  // Carisma: ogni punto vale il 2,5% su Speciali, mosse avanti e Ultimate. Resistenza: ogni punto toglie l'1,5% ai danni presi
  const battuta = function (P) { return (P.t - P.scarto) / P.quarto; };
  const carisma = function (F) { return Math.max(0.4, 1 + 0.045 * (stat(F, 'car') - 14) + 0.03 * (stat(F, 'mana') - 12)); };      // la potenza di mosse e speciali: conta soprattutto il Carisma, un po' il Mana
  const incassa = function (O) { return (1 - 0.015 * stat(O, 'res')) / 0.82; };
  const vai = function (F, st) { F.st = st; F.t = 0; F.coda = false; if (st === 'terra') { F.pestato = 0; F.spazzato = false; } };
  // chi viene buttato giu' da una spazzata resta steso piu' a lungo e si prende fino a tre colpi. Nelle altre cadute resta intoccabile
  const pestabile = function (O) { return O.st === 'terra' && !!O.spazzato && O.vita > 0 && O.t > 0.2 && O.pestato < 3; };
  const sottoMeta = function (F) { return F.sempre || F.vita > 0 && F.vita < F.base.vita * 0.5; };
  const libero = function (F) { return F.st === 'fermo' || F.st === 'salto'; };
  const colpiMax = function (F) { const d = stat(F, 'des'); return d >= 16 ? 5 : d >= 12 ? 4 : 3; };      // la Destrezza da' piu' colpi, la Forza li fa piu' pesanti: cinque colpi agili valgono tre colpi forti
  // una mossa grossa si evita parando o stando in aria
  const evita = function (O) { return (O.st === 'fermo' && O.para) || O.y > 0.3; };

  const inPatria = function (F) { return !!F.asta && Math.abs(F.x - F.asta.x) < T.raggioPatria; };
  function togli(P, O, quanto, tipo, da) {
    quanto *= incassa(O) * (O.base.fragile || 1); if (O.st === 'ambra') quanto *= T.doppio;
    if (inPatria(O)) { quanto *= T.patria; P.ev.push({ e: 'protetto', i: O.i, x: O.x }); }
    O.vita = Math.max(0, O.vita - quanto);
    P.ev.push({ e: 'danno', i: O.i, quanto: quanto, tipo: tipo, x: O.x, y: O.y, lato: da ? da.lato : -O.lato });
  }

  // Onniscenza: finche' dura la Speciale copiata, Etapo combatte come se fosse l'altro
  const chi = function (F) { return F.copia || F.id; }, miraDi = function (F) { return C[chi(F)].mira; };
  const mangia = function (O) { return O.st === 'ulti' && (O.id === 'cappels' || O.id === 'kiai' || O.id === 'victor'); };      // Kiai alla sua festa lo fermano solo i calci e i finali di combo; mentre mangia il panino lo ferma solo un calcio: il resto fa male ma non lo smuove
  const NORMALI = ['colpo', 'calcio', 'lancetta', 'nero', 'raggio', 'laser', 'unghia', 'schizzo'];
  const perfetta = function (O) { return O.paraT <= T.perfetta && !O.goffo; };
  // un colpo che cerca di arrivare. Restituisce true se è andato a segno
  function colpisci(P, F, O, o) {
    if (o.portata && Math.abs(F.x - O.x) > o.portata) return false;
    if (F.rabbia > 0 && P.caso() < T.sbaglia) { P.ev.push({ e: 'mancato', i: F.i, x: O.x }); return false; }      // "Adesso ti spiego": troppo arrabbiato per mirare
    if (pestabile(O) && !o.lontano && !F.lungo && (o.tipo === 'colpo' || o.tipo === 'calcio')) {
      const cr = P.caso() < 0.015 * stat(F, 'int'), d = o.danno * T.spazzato * (cr ? 1.5 : 1); O.pestato++; togli(P, O, d, o.tipo, F);
      P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x + F.lato * 0.4, forte: !!o.forte, critico: cr, tipo: o.tipo, giu: true }); return true;
    }
    if (O.st === 'preso' && O.formiche > 0 && O.inv <= 0) {      // coperto di formiche non puo' difendersi: ogni colpo entra, ma resta li' a dimenarsi
      const cr = P.caso() < 0.015 * stat(F, 'int'), d = o.danno * (cr ? 1.5 : 1); togli(P, O, d, o.tipo, F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: !!o.forte, critico: cr, tipo: o.tipo }); return true; }
    if (O.inv > 0 || O.st === 'terra' || O.st === 'preso' || O.st === 'fontana') return false;
    if (O.y > 0.45) return false;
    if (O.st === 'fermo' && O.para) {
      if (perfetta(O) && !o.lontano) {                    // parata all'ultimo istante: chi ha colpito resta scoperto
        P.ev.push({ e: 'perfetta', i: O.i, x: O.x }); O.spec = Math.min(1, O.spec + 0.08); O.cdColpo = O.cdCalcio = 0; O.paraT = 9;
        if (F.y > 0.05) { F.st = 'volato'; F.t = 0; F.vy = 2.5; F.vx = -F.lato * 2.5; } else { vai(F, 'colpito'); F.durata = 0.75; F.vx = -F.lato * 2.2; F.fin = ''; }
        return false;
      }
      P.ev.push({ e: 'parata', i: O.i, x: O.x }); O.vx = F.lato * 1.3; F.vx = -F.lato * 0.8; return false;
    }
    if (o.alto && O.st === 'fermo' && O.basso) { P.ev.push({ e: 'abbassato', i: O.i, x: O.x }); return false; }      // il colpo alto gli passa sopra la testa
    if (o.alto && O.base.bassa && libero(O) && P.caso() < O.base.bassa) { P.ev.push({ e: 'abbassato', i: O.i, x: O.x, bassa: true }); return false; }      // Lorenza e' cosi' piccola che il colpo alto passa sopra
    if (!o.sicuro && libero(O) && P.caso() < 0.015 * stat(O, 'des')) { P.ev.push({ e: 'schivata', i: O.i, x: O.x }); vai(O, 'schiva'); O.inv = 0.22; return false; }
    let d = o.danno; const critico = P.caso() < 0.015 * stat(F, 'int');
    if (critico) d *= 1.5;
    let tempo = false;
    if (o.aTempo && F.id === 'cappels') { F.ritmo++; if (F.ritmo >= 4) { F.ritmo = 0; d *= 1.8; tempo = true; } P.ev.push({ e: 'ritmo', i: F.i, n: tempo ? 4 : F.ritmo }); }
    const tira = O.st === 'speciale' && (chi(O) === 'lorenza' || chi(O) === 'peter' || chi(O) === 'kiai' || chi(O) === 'johan') && NORMALI.indexOf(o.tipo) >= 0;      // mentre piange nessun colpo normale la ferma: solo speciali, mosse e ultimate
    const duro = mangia(O) && o.tipo !== 'calcio' && !(O.id === 'kiai' && (o.tipo === 'lancetta' || o.tipo === 'nero' || o.tipo === 'colpo' && (o.forte || o.effetto))) && !(o.tipo === 'spinta' && F.id === 'kevin');      // i Calci nel culo di Kevin valgono come calcio
    if (O.st === 'parola' || (O.st === 'ulti' && O.base.calma && !duro) || (!tira && O.st === 'speciale' && O.t < (miraDi(O) || 0.9)) || (O.st === 'avanti' && O.id !== 'cappels' && O.t < (O.id === 'victor' ? O.n ? 0 : 0.95 : O.id === 'ricky' ? 0.68 : O.id === 'arbi' ? 0.46 : O.id === 'von' ? 1.0 : chi(O) === 'etapo' ? 0.84 : 0.36))) P.ev.push({ e: 'interrotto', i: O.i, x: O.x, che: O.st });
    if (O.st === 'ulti' && !O.base.calma) return false;
    if (duro) { togli(P, O, d, o.tipo, F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: !!o.forte || tempo, critico: critico, tempo: tempo, tipo: o.tipo }); if (!O.n) { O.n = 1; P.ev.push({ e: 'nonmolla', i: O.i, x: O.x }); } return F.st !== 'avanti' && F.st !== 'speciale'; }
    togli(P, O, d, o.tipo, F);
    P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: !!o.forte || tempo, critico: critico, tempo: tempo, tipo: o.tipo });
    if (F.buff.tipo === 'tavolozza' && F.buff.t > 0 && F.st !== 'avanti') {      // la Tavolozza: rosso brucia, blu rallenta, verde cura
      const q = F.tinta; F.tinta = (F.tinta + 1) % 3; let v = 0;
      if (q === 0) O.brucia = 2; else if (q === 1) O.lento = 1.4; else { v = Math.min(F.base.vita - F.vita, T.cura); F.vita += v; }
      P.ev.push({ e: 'tinta', i: F.i, x: q === 2 ? F.x : O.x, q: q, v: v });
    }
    if (F.buff.tipo === 'smalto' && F.buff.t > 0 && o.tipo !== 'unghia') { if (O.sanguina <= 0.2) P.ev.push({ e: 'sanguina', i: O.i, x: O.x }); O.sanguina = 3; }
    if (O.st === 'ambra') { P.ev.push({ e: 'scheggiata', i: O.i, x: O.x, quanto: d }); return true; }      // la pietra regge finche' non scade il tempo
    if (O.st === 'calcio' && O.t < 0.26 && !O.fin && !o.forte && !o.effetto && !tempo) return true;      // chi sta calciando incassa i colpi leggeri e tira dritto
    if (tira) return true;
    O.colpiPresi++;
    vai(O, 'colpito'); O.para = false; O.fin = ''; O.gira = O.codaC = O.aSegno = false;
    if (o.effetto === 'vola') { O.st = 'volato'; O.t = 0; O.y = Math.max(O.y, 0.02); O.vy = 5.4; O.vx = F.lato * 2.6; O.inv = 2.2; O.colpiPresi = 0; P.ev.push({ e: 'volato', i: O.i, x: O.x }); }
    else if (o.effetto === 'terra') { vai(O, 'terra'); O.spazzato = F.st === 'spazzata'; O.vx = F.lato * (O.spazzato ? 0.5 : 1.0); O.inv = O.spazzato ? 2.5 : 1.9; O.colpiPresi = 0; P.ev.push({ e: 'terra', i: O.i, x: O.x }); }
    else if (o.effetto === 'stordisce') { O.durata = O.stordito = 1.15; O.vx = F.lato * 1.2; O.colpiPresi = 0; P.ev.push({ e: 'stordito', i: O.i, x: O.x }); }
    else if (o.forte || tempo) {
      O.durata = 0.5; O.vx = F.lato * (tempo ? T.spinta * 1.15 : T.spinta); O.inv = T.riparo; O.colpiPresi = 0;
      if (P.arena === 0 && O.x > 3.0 && F.lato > 0 && O.asciutto <= 0 && O.vita > 0) { vai(O, 'fontana'); O.asciutto = 14; O.inv = 2.2; P.ev.push({ e: 'volo', i: O.i }); }
    } else { O.durata = o.durata || 0.34; O.vx = F.lato * 0.9; if (O.colpiPresi > 5) { O.inv = 0.6; O.colpiPresi = 0; } }
    return true;
  }


  // ---------- speciali ----------
  // le cinque della festa di Kiai: +6 a una caratteristica sola
  const FESTA = [['vel', 'Zucchero Turbo'], ['forza', 'Pillolina'], ['mana', 'Funghetto magico'], ['res', 'Polvere Equina'], ['car', 'Acqua Sporcata']];
  const SPECIALE = {
    victor: function (P, F, O, prima) {                   // Frate ce li hai mille euro?: glielo chiede, gli mette un braccio intorno e lo svuota. Per 7 secondi 2 punti di ogni statistica passano a lui. Si para o si salta
      const l = F.lato, W = T.mille * POTENZA * carisma(F) * F.base.mano; F.vx = 0;
      if (F.n === 0) { if (F.t < 0.7) F.lato = O.x >= F.x ? 1 : -1;
        if (F.t > 0.7) F.vx = l * 7;
        if (F.t > 0.7 && Math.abs(F.x - O.x) < 0.95) { F.vx = 0;
          if (O.y <= 0.45 && colpisci(P, F, O, { danno: W * 0.1, tipo: 'fruga', lontano: true, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = O.basso = false; O.y = O.vy = O.vx = 0; F.n = 1; F.k = 0; F.t = 1.5; F.furto = O.furto = T.furto; F.furtoV = 1; O.furtoV = -1; P.ev.push({ e: 'furto', i: F.i, x: O.x }); }
          else { if (F.st !== 'speciale') return; if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t; }
        } else if (F.t > 1.25) { P.ev.push({ e: 'vuoto', i: F.i }); F.n = 99; F.fuga = F.t; }
      } else if (F.n === 1) {
        const X = Math.max(-MURO + 0.8, Math.min(MURO - 0.8, O.x)); O.x += (X - O.x) * 0.2; F.x += (O.x - l * 0.72 - F.x) * 0.2;
        while (F.k < 5 && F.t >= 1.62 + F.k * 0.17) { F.k++; togli(P, O, W * 0.1, 'fruga', F); P.ev.push({ e: 'banconota', i: F.i, x: O.x, k: F.k }); }
        if (F.t >= 2.55) { togli(P, O, W * 0.4, 'pesante', F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: true, tipo: 'pesante' }); vai(O, 'volato'); O.y = 0.02; O.vy = 3.6; O.vx = l * 2.8; O.inv = 1.9; O.colpiPresi = 0; P.ev.push({ e: 'volato', i: O.i, x: O.x }); F.n = 2; F.fuga = F.t; }
      }
      if (F.n === 2 && F.t > F.fuga + 0.45 || F.n === 99 && F.t > F.fuga + 0.4) vai(F, 'fermo');
    },
    mubarak: function (P, F, O, prima) {                  // Zi Zi Zi: lo ipnotizza e gli fa prendere a pugni se' stesso, poi gli ruba l'arma e lo colpisce con quella. Si para, si salta o si sta lontani
      const l = F.lato, W = T.zizi * POTENZA * carisma(F) * F.base.mano; F.vx = 0;
      if (F.n === 0) { if (F.t < 0.8) F.lato = O.x >= F.x ? 1 : -1;
        if (prima < 0.9 && F.t >= 0.9) {
          if (O.y <= 0.45 && Math.abs(F.x - O.x) < 4.2 && colpisci(P, F, O, { danno: W * 0.05, tipo: 'ipnosi', lontano: true, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = O.basso = false; O.y = O.vy = O.vx = 0; F.n = 1; F.k = 0; P.ev.push({ e: 'ipnosi', i: O.i, x: O.x }); }
          else { if (F.st !== 'speciale') return; if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t; } }
      } else if (F.n === 1) {
        while (F.k < 3 && F.t >= 1.42 + F.k * 0.42) { F.k++; togli(P, O, W * 0.16, 'sestesso', F); P.ev.push({ e: 'sestesso', i: O.i, x: O.x, k: F.k }); }
        if (prima < 2.62 && F.t >= 2.62) P.ev.push({ e: 'rubata', i: F.i, x: O.x });
        if (F.t > 2.75 && F.t < 3.3) { const m = O.x - l * 1.12 - F.x; F.vx = m * l > 0.03 ? l * Math.min(7, Math.abs(m) * 11) : 0; }
        if (prima < 3.3 && F.t >= 3.3) { togli(P, O, W * 0.17, 'rubata', F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: false, tipo: 'rubata' }); }
        if (prima < 3.75 && F.t >= 3.75) { togli(P, O, W * 0.3, 'rubata', F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: true, tipo: 'rubata' }); vai(O, 'volato'); O.y = 0.02; O.vy = 4.4; O.vx = l * 2.8; O.inv = 2.1; O.colpiPresi = 0; P.ev.push({ e: 'volato', i: O.i, x: O.x }); F.n = 2; F.fuga = F.t; }
      }
      if (F.n === 2 && F.t > F.fuga + 0.5 || F.n === 99 && F.t > F.fuga + 0.4) vai(F, 'fermo');
    },
    kevin: function (P, F, O, prima) {                    // Calvin Klein: dieci secondi con forza, destrezza, carisma e resistenza a 20. Poi resta intontito e non puo' attaccare
      if (prima < 0.95 && F.t >= 0.95) { const b = F.base; F.fiacco = 0; F.buff = { forza: 20 - b.forza, des: 20 - b.des, car: 20 - b.car, res: 20 - b.res, vel: 0, t: T.polvere, tipo: 'polvere' }; P.ev.push({ e: 'potenzia', i: F.i, tipo: 'polvere' }); }
      if (F.t > 1.3) vai(F, 'fermo');
    },
    peter: function (P, F, O, prima) {                    // Kalash bosniaco: dodici colpi. Chi para prende solo le schegge, chi e' in aria li evita
      F.vx = 0; if (F.t < miraDi(F)) F.lato = O.x >= F.x ? 1 : -1;      // prima minaccia, poi spara: mentre parla lo si puo' colpire ma non fermare con un colpo normale
      for (let k = 0; k < 12; k++) { const q = miraDi(F) + k * 0.1; if (prima < q && F.t >= q) { F.n = k + 1; const su = O.y > 0.3, l = O.st === 'fermo' && O.para; P.ev.push({ e: 'raffica', i: F.i, k: k, x: O.x, preso: !su }); if (su) continue;
        if (l && O.inv <= 0) { togli(P, O, T.kalash * T.scheggia * POTENZA * carisma(F) * F.base.mano, 'kalash', F); O.vx = F.lato * 0.5; if (k % 3 === 0) P.ev.push({ e: 'parata', i: O.i, x: O.x }); continue; }
        O.colpiPresi = 0; colpisci(P, F, O, { danno: T.kalash * POTENZA * carisma(F) * F.base.mano, tipo: 'kalash', lontano: true, sicuro: k > 0, durata: 0.22, forte: k === 11 }); if (F.st !== 'speciale') return; } }
      if (F.t > miraDi(F) + 1.45) vai(F, 'fermo');
    },
    kiai: function (P, F, O, prima) {                     // Freestyle: meta' delle volte la strofa gli riesce, e le rime fanno piu' male; altrimenti sbaglia la chiusura. Mentre rappa un colpo normale non lo ferma
      F.vx = 0; if (F.t < 0.9) F.lato = O.x >= F.x ? 1 : -1; if (F.t <= DT * 1.5) { F.max = P.caso() < 0.5 ? 1 : 0; P.ev.push({ e: 'strofa', i: F.i, rima: F.max === 1 }); }
      const Z = SB.STROFE[F.max === 1 ? 'rima' : 'stonata']; Z.barre.forEach(function (b, k) { if (prima < b.t && F.t >= b.t) { F.n++; const r = F.max === 1 && k > 0; P.lacrime.push({ da: F.i, x: F.x + F.lato * 0.3, v: F.lato * 6.2, y: 1.42, t: 0, barra: true, rima: r, m: b.m, parola: b.parola }); P.ev.push({ e: 'barra', i: F.i, k: k, rima: r }); } });
      if (F.t > Z.fine) vai(F, 'fermo');
    },
    lorenza: function (P, F, O, prima) {                  // Quante volte: da 2 a 5 lacrime corrosive, a caso. Si parano, si saltano o ci si abbassa
      F.vx = 0; if (prima < 0.3 && F.t >= 0.3) { F.max = 2 + Math.floor(P.caso() * 4); F.n = 0; P.ev.push({ e: 'quante', i: F.i, n: F.max }); }
      while (F.t >= 0.42 + F.n * 0.21 && F.n < F.max && F.t >= 0.3) { F.n++; P.lacrime.push({ da: F.i, x: F.x + F.lato * 0.3, v: F.lato * 6.6, y: 1.3, t: 0 }); P.ev.push({ e: 'lacrima', i: F.i, n: F.n }); }
      if (F.t > 0.42 + F.max * 0.21 + 0.2) vai(F, 'fermo');
    },
    von: function (P, F, O, prima) {                      // Bomba Maradona: la tira fuori dalla tasca e la lancia dov'e' l'altro in quel momento. Si para, si salta o ci si sposta
      if (prima < 0.56 && F.t >= 0.56) { const x0 = F.x + F.lato * 0.35, x1 = Math.max(-MURO, Math.min(MURO, O.x)); P.bombe.push({ da: F.i, x0: x0, x1: x1, x: x0, y: 1.6, t: 0, T: 0.42 + 0.07 * Math.abs(x1 - x0), lato: F.lato }); P.ev.push({ e: 'lanciata', i: F.i }); }
      if (F.t > 1.0) vai(F, 'fermo');
    },
    patryk: function (P, F, O, prima) {                   // un cicchetto: se lo colpiscono prima che finisca, lo rovescia (ma non e' contato)
      if (prima < 0.9 && F.t >= 0.9) { F.shot = P.shot[F.i] = Math.min(3, F.shot + 1); P.ev.push({ e: 'shot', i: F.i, n: F.shot }); }
      if (F.t > 1.4) vai(F, 'fermo');
    },
    genos: function (P, F, O, prima) {                    // Colonia di formiche: tocca terra, si apre il formicaio e l'esercito corre verso l'altro. Parare non serve: si salta
      F.vx = 0;
      if (prima < 0.5 && F.t >= 0.5) { P.formiche = P.formiche.filter(function (a) { return a.da !== F.i || a.st === 'addosso'; }); P.formiche.push({ da: F.i, x0: F.x + F.lato * 0.66, x: F.x + F.lato * 0.66, v: F.lato * 4.9, lato: F.lato, t: 0, st: 'corre', k: 0, saltate: false }); P.ev.push({ e: 'formiche', i: F.i, x: F.x + F.lato * 0.66 }); }
      if (F.t > 1.0) vai(F, 'fermo');
    },
    herzeg: function (P, F, O, prima) {                   // scatto con la tessera, poi 16 coltellate
      if (F.n === 0) {
        if (F.t > 0.3) F.vx = F.lato * 5.2;
        if (F.t > 0.3 && Math.abs(F.x - O.x) < 1.0 && O.st !== 'terra') {
          F.vx = 0; if (F.rabbia > 0 && P.caso() < T.sbaglia) { P.ev.push({ e: 'mancato', i: F.i, x: O.x }); F.durata = 0.45; F.n = 99; F.t = 0; return; }
          if (evita(O) || O.inv > 0 || !(libero(O) || O.st === 'colpito' || O.st === 'colpo' || O.st === 'tiro' || O.st === 'parola' || O.st === 'calcio' || O.st === 'spazzata' || O.st === 'lancetta' || O.st === 'avanti' || O.st === 'volante' || O.st === 'schiva' || O.st === 'speciale')) { P.ev.push({ e: 'parata', i: O.i, x: O.x }); F.durata = 0.45; F.n = 99; F.t = 0; return; }
          F.n = 1; F.t = 1; vai(O, 'preso'); O.para = false; P.ev.push({ e: 'preso', i: O.i });
        } else if (F.t > 0.72) { F.n = 99; F.t = 0; F.durata = 0.35; }
      } else if (F.n < 17) {
        F.vx = 0;
        while (F.n < 17 && F.t >= 1 + F.n * 0.085) { togli(P, O, (F.id === 'herzeg' ? 27 : 25) / 16 * POTENZA * 1.25 * carisma(F), 'lama', F); P.ev.push({ e: 'coltellata', i: O.i, x: O.x, n: F.n }); F.n++; }
        if (F.n === 17) { vai(O, 'colpito'); O.durata = 0.7; O.vx = F.lato * 3.4; O.inv = 0.9; F.n = 99; F.t = 0; F.durata = 0.5; P.ev.push({ e: 'frase', i: F.i, quale: 'speciale' }); }
      } else if (F.t > F.durata) vai(F, 'fermo');
    },
    johan: function (P, F, O, prima) {                    // Braccio di Lego: il braccio si copre di mattoncini, diventa un cannone e spara. Chi para prende solo le briciole, chi salta lo evita
      F.vx = 0; if (F.t < 1.1) F.lato = O.x >= F.x ? 1 : -1; if (prima < 0.72 && F.t >= 0.72) P.ev.push({ e: 'braccioC', i: F.i });
      for (let k = 0; k < 6; k++) { const q = 1.15 + k * 0.1; if (prima < q && F.t >= q) { F.n = k + 1; if (k === 0) P.ev.push({ e: 'braccioF', i: F.i }); if (O.y > 0.3) continue;
        if (O.st === 'fermo' && O.para && O.inv <= 0) { togli(P, O, T.braccio * T.scheggia * POTENZA * carisma(F) * F.base.mano, 'braccio', F); O.vx = F.lato * 0.7; if (k % 2 === 0) P.ev.push({ e: 'parata', i: O.i, x: O.x }); continue; }
        O.colpiPresi = 0; colpisci(P, F, O, { danno: T.braccio * POTENZA * carisma(F) * F.base.mano, tipo: 'braccio', lontano: true, sicuro: k > 0, durata: 0.24, forte: k === 5 }); if (F.st !== 'speciale') return; } }
      if (F.t > 2.2) vai(F, 'fermo');
    },
    arbi: function (P, F, O, prima) {                     // una valanga di parole: l'altro si arrabbia e sbaglia quasi tutto
      if (prima < 0.95 && F.t >= 0.95 && O.st !== 'ko') { O.rabbia = T.rabbia * carisma(F); P.ev.push({ e: 'arrabbiato', i: O.i, x: O.x }); }
      if (F.t > 1.35) vai(F, 'fermo');
    },
    emma: function (P, F, O, prima) {                     // si soffia sulle unghie: da adesso ogni graffio fa sanguinare
      if (prima < 0.62 && F.t >= 0.62) { F.buff = { car: 0, res: 0, forza: 0, vel: 0, t: T.smalto * carisma(F), tipo: 'smalto' }; P.ev.push({ e: 'potenzia', i: F.i, tipo: 'smalto' }); }
      if (F.t > 0.85) vai(F, 'fermo');
    },
    ricky: function (P, F, O, prima) {                    // intinge la lama: ogni colpo a segno ha un colore diverso
      if (prima < 0.6 && F.t >= 0.6) { F.buff = { car: 0, res: 0, forza: 0, vel: 0, t: T.tavolozza * carisma(F), tipo: 'tavolozza' }; F.tinta = 0; P.ev.push({ e: 'potenzia', i: F.i, tipo: 'tavolozza' }); }
      if (F.t > 0.85) vai(F, 'fermo');
    },
    cappels: function (P, F, O, prima) {                  // Testa calda: interrompe quel che l'altro sta facendo, e per tre secondi abbondanti lo lascia confuso: comandi al contrario, niente attacchi e niente parata
      if (prima < 0.85 && F.t >= 0.85 && O.st !== 'ko') { O.confuso = T.confusione * carisma(F); O.para = false; if (['colpo', 'calcio', 'spazzata', 'tiro', 'parola', 'lancetta', 'nero', 'avanti', 'speciale'].indexOf(O.st) >= 0 && O.y <= 0.05) { if (O.st === 'avanti' || O.st === 'speciale' || O.st === 'parola') P.ev.push({ e: 'interrotto', i: O.i, x: O.x, che: O.st }); vai(O, 'colpito'); O.durata = 0.4; O.vx = 0; O.fin = ''; O.gira = O.codaC = O.aSegno = false; } P.ev.push({ e: 'confuso', i: O.i, x: O.x }); }
      if (F.t > 1.15) vai(F, 'fermo');
    }
  };

  // ---------- la Mossa: ha un tasto suo e costa mezza barra ----------
  const AVANTI = {
    mubarak: function (P, F, O, prima) {                  // Ce l'hai cendino? Gli fruga le tasche. Se lo trova si accende una canna e si cura, se non lo trova va in furia: tutte le statistiche a 20 per cinque secondi
      const l = F.lato, W = T.cendino * POTENZA * carisma(F) * F.base.mano; F.vx = 0;
      if (F.n === 0) {
        if (F.t > 0.22) F.vx = l * 6.8;
        if (F.t > 0.22 && Math.abs(F.x - O.x) < 0.95) { F.vx = 0;
          if (O.y <= 0.45 && colpisci(P, F, O, { danno: W * 0.25, tipo: 'fruga', lontano: true, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = O.basso = false; O.y = O.vy = O.vx = 0; F.n = 1; F.t = 1; P.ev.push({ e: 'fruga', i: F.i, x: O.x }); }
          else { if (F.st !== 'avanti') return; if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t; }
        } else if (F.t > 0.62) { P.ev.push({ e: 'vuoto', i: F.i }); F.n = 99; F.fuga = F.t; }
      } else if (F.n === 1) {
        const X = Math.max(-MURO + 0.8, Math.min(MURO - 0.8, O.x)); O.x += (X - O.x) * 0.2; F.x += (O.x - l * 0.72 - F.x) * 0.2;
        if (F.t >= 2.15) { const si = P.caso() < 0.5; F.k = 0; P.ev.push({ e: 'cendino', i: F.i, x: O.x, si: si }); togli(P, O, W * (si ? 0.25 : 0.75), 'fruga', F); vai(O, 'colpito'); O.durata = si ? 0.6 : 0.8; O.vx = l * (si ? 3.4 : 6); O.inv = si ? 0 : 0.5; O.colpiPresi = 0; F.n = si ? 2 : 3; }
      } else if (F.n === 2) {                              // si accende la canna: tre tiri lunghi, finche' non lo interrompono
        while (F.k < 10 && F.t >= 2.75 + F.k * 0.09) { F.k++; F.vita = Math.min(F.base.vita, F.vita + T.canna / 10); if (F.k === 1 || F.k === 6) P.ev.push({ e: 'tiroC', i: F.i }); }
        if (prima < 3.6 && F.t >= 3.6) P.ev.push({ e: 'curato', i: F.i, x: F.x, v: T.canna });
        if (F.t > 3.95) vai(F, 'fermo');
      } else if (F.n === 3) {
        if (prima < 2.6 && F.t >= 2.6) { const b = F.base; F.buff = { t: T.furia, tipo: 'furia' }; ['vel', 'des', 'forza', 'int', 'car', 'res', 'mana'].forEach(function (k) { F.buff[k] = Math.max(0, 20 - b[k]); }); P.ev.push({ e: 'potenzia', i: F.i, tipo: 'furia' }); }
        if (F.t > 2.85) vai(F, 'fermo');
      }
      if (F.n === 99 && F.t > F.fuga + 0.4) vai(F, 'fermo');
    },
    etapo: function (P, F, O, prima) {                    // Arma dei fedeli: dal cielo gli arriva un'ascia gigante di luce, e la cala con tutta la sua forza. Si para, si salta o ci si allontana
      if (F.t < 0.5) F.lato = O.x >= F.x ? 1 : -1; const l = F.lato; F.vx = F.t > 0.52 && F.t < 0.86 && Math.abs(F.x - O.x) > 1.55 ? l * 3.4 : 0;
      if (prima < 0.86 && F.t >= 0.86) { const si = colpisci(P, F, O, { portata: 2.35, danno: T.ascia * POTENZA * carisma(F) * F.base.mano, tipo: 'ascia', effetto: 'terra', forte: true, sicuro: true, lontano: true }); P.ev.push({ e: 'ascia', i: F.i, x: F.x + l * 1.75, preso: si }); if (F.st !== 'avanti') return; F.vx = 0; }
      if (F.t > 1.5) vai(F, 'fermo');
    },
    victor: function (P, F, O, prima) {                   // Scatola di cioccolatini: decide l'altro. Se non para li mangia e Victor raddoppia Carisma e Mana; se para li rifiuta, e lui si offende: un colpo che vale tre e sfonda la parata, si evita solo saltando
      const l = F.lato; F.vx = 0;
      if (F.n === 0) { F.lato = O.x >= F.x ? 1 : -1;
        if (prima < 0.3 && F.t >= 0.3) P.ev.push({ e: 'offre', i: F.i, x: O.x });
        if (F.t > 0.45 && O.st === 'fermo' && O.para) { F.n = 1; F.fuga = F.t; F.colpito = false; P.ev.push({ e: 'rifiutati', i: F.i, x: O.x }); return; }
        if (F.t >= 0.95) { F.n = 2; F.fuga = F.t; F.dolce = T.dolce; F.spec = Math.min(1, F.spec + T.zucchero); P.ev.push({ e: 'graditi', i: F.i, x: O.x }); }
      } else if (F.n === 1) { const u = F.t - F.fuga;
        if (u < 0.55) F.lato = O.x >= F.x ? 1 : -1; else if (u < 0.98 && !F.colpito && Math.abs(F.x - O.x) > 1.02) F.vx = l * 7.6;
        if (u > 0.62 && u < 1.02 && !F.colpito && Math.abs(F.x - O.x) < 1.25) { F.colpito = true;
          if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x });
          else { const rotta = O.st === 'fermo' && O.para; if (rotta) O.para = false; if (colpisci(P, F, O, { portata: 1.4, danno: T.offesa * pugno(F), tipo: 'offesa', forte: true, sicuro: true }) && rotta) P.ev.push({ e: 'guardia', i: O.i, x: O.x }); if (F.st !== 'avanti') return; } }
        if (u > 1.02 && !F.colpito) { F.colpito = true; P.ev.push({ e: 'vuoto', i: F.i }); }
        if (u > 1.4) { vai(F, 'fermo'); F.cdColpo = 0.35; }
      } else if (F.t > F.fuga + 0.45) vai(F, 'fermo');
    },
    kevin: function (P, F, O, prima) {                    // Calci nel culo: lo afferra per la spalla, lo gira e gli tira un calcione. Se l'altro para in tempo non succede niente
      const l = F.lato, W = T.pedatone * POTENZA * carisma(F) * F.base.mano; F.vx = 0;
      if (F.n === 0) {
        if (F.t > 0.2) F.vx = l * 7.4;
        if (F.t > 0.2 && Math.abs(F.x - O.x) < 0.98) { F.vx = 0;
          if (O.y <= 0.45 && colpisci(P, F, O, { danno: W * 0.1, tipo: 'spinta', lontano: false, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = false; O.y = O.vy = 0; F.n = 1; F.t = 1; P.ev.push({ e: 'girato', i: O.i, x: O.x }); }
          else { if (F.st !== 'avanti') return; if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t; }
        } else if (F.t > 0.6) { P.ev.push({ e: 'vuoto', i: F.i }); F.n = 99; F.fuga = F.t; }
      } else if (F.n === 1) {
        if (F.t > 1.06) O.lato = l;                       // adesso gli da' le spalle
        const X = Math.max(-MURO + 0.95, Math.min(MURO - 0.95, O.x)); O.x += (X - O.x) * 0.2; F.x += (O.x - l * 0.92 - F.x) * 0.2;
        if (F.t >= 1.5) { togli(P, O, W * 0.9, 'pedata', F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: true, tipo: 'pedata' }, { e: 'pedatone', i: O.i, x: O.x, lato: l }); vai(O, 'volato'); O.lato = l; O.y = 0.02; O.vy = 4.3; O.vx = l * 3.3; O.inv = 2.1; O.colpiPresi = 0; P.ev.push({ e: 'volato', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t; }
      }
      if (F.n === 99 && F.t > F.fuga + (F.fuga > 1 ? 0.55 : 0.4)) vai(F, 'fermo');
    },
    peter: function (P, F, O, prima) {                    // Lanciafiamme Homemade: fiammata corta, e chi la prende continua a bruciare
      F.vx = 0; if (prima < 0.46 && F.t >= 0.46) P.ev.push({ e: 'fiammata', i: F.i });
      for (let k = 0; k < 6; k++) { const q = 0.52 + k * 0.12; if (prima < q && F.t >= q) { O.colpiPresi = 0; if (colpisci(P, F, O, { portata: 2.15, danno: T.fiamma * POTENZA * carisma(F) * F.base.mano, tipo: 'fiamma', lontano: true, sicuro: k > 0, durata: 0.24, forte: k === 5 })) O.brucia = 2; F.vx = 0; if (F.st !== 'avanti') return; } }
      if (F.t > 1.42) vai(F, 'fermo');
    },
    kiai: function (P, F, O, prima) {                     // Giocoleria pericolosa: fa girare tre palline e poi le lancia, e scoppiano. Si parano, si saltano o ci si sposta
      F.vx = 0; const l = F.lato;
      for (let k = 0; k < 3; k++) { const q = 0.72 + k * 0.14; if (prima < q && F.t >= q) { const x0 = F.x + l * 0.35, x1 = Math.max(-MURO, Math.min(MURO, O.x + l * (k - 1) * 0.28)); F.n = k + 1; P.palle.push({ da: F.i, k: k, x0: x0, x1: x1, x: x0, y: 1.35, t: 0, T: 0.34 + 0.06 * Math.abs(x1 - x0), lato: l }); P.ev.push({ e: 'pallina', i: F.i, k: k }); } }
      if (F.t > 1.3) vai(F, 'fermo');
    },
lorenza: function (P, F, O, prima) {                  // Festa a sorpresa: pacchi regalo bomba su tutta la mappa. Scoppiano a ondata partendo da lei: ci si salva solo saltando
      if (prima < 0.5 && F.t >= 0.5) { const g = { preso: false }; for (let i = 0; i < 9; i++) { const x = -MURO + i * MURO / 4; P.pacchi.push({ da: F.i, x: x, y: 5, t: -0.045 * Math.abs(x - F.x), T: 0.95, g: g, col: i % 4 }); } P.ev.push({ e: 'festa', i: F.i }); }
      if (F.t > 1.35) vai(F, 'fermo');
    },
    von: function (P, F, O, prima) {                      // Speed: arriva Zio Mauro da dietro. +2 Intelletto e +2 Destrezza per 15 secondi, si sommano, massimo 3 a partita
      F.vx = 0; if (prima === 0 || F.t <= DT * 1.5) F.da = O.x >= F.x ? 1 : -1; const l = F.da;
      if (F.n === 0) { F.n = 1; P.zio = { da: F.i, x: F.x - l * 5, lato: l, st: 'corre', t: 0, passo: 0, vx: 0 }; P.ev.push({ e: 'zio', i: F.i }); }
      F.lato = F.t > 0.2 && F.t < 1.12 ? -l : l;
      if (prima < 1.0 && F.t >= 1.0) { const b = F.buff.t > 0 && F.buff.tipo === 'speed' ? F.buff : { int: 0, des: 0 }; F.righe = P.righe[F.i] = Math.min(3, F.righe + 1); F.buff = { car: 0, res: 0, forza: 0, vel: 0, int: b.int + 2, des: b.des + 2, t: T.speed, tipo: 'speed' }; P.ev.push({ e: 'speed', i: F.i, n: F.righe, q: F.buff.int }); }
      if (F.t > 1.3) { F.lato = l; vai(F, 'fermo'); }
    },
    patryk: function (P, F, O, prima) {                   // coltellino svizzero (barra intera): scatta, sei coltellate piu' due per ogni shot, gli passa oltre, il taglio arriva un attimo dopo e resta il sangue. Chi para prende un graffio
      const l = F.lato, W = T.coltello * POTENZA * carisma(F) * F.base.mano; F.vx = 0;
      if (F.n === 0) {
        if (F.t > 0.24) F.vx = l * 8.5;
        if (F.t > 0.24 && Math.abs(F.x - O.x) < 1.02) { F.vx = 0;
          if (O.y <= 0.45 && colpisci(P, F, O, { danno: W * 0.12, tipo: 'lamina', lontano: true, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = false; O.y = O.vy = 0; F.n = 1; F.k = 0; F.t = 1; }
          else { if (F.st !== 'avanti') return; if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); else if (O.st === 'fermo' && O.para && O.inv <= 0) { togli(P, O, W * 0.2, 'lama', F); P.ev.push({ e: 'coltellata', i: O.i, x: O.x, n: 0 }); } F.n = 99; F.fuga = F.t; }
        } else if (F.t > 0.62) { P.ev.push({ e: 'vuoto', i: F.i }); F.n = 99; F.fuga = F.t; }
      } else if (F.n === 1) {
        const quante = 6 + 2 * F.shot, fuori = (O.x + l * 1.1) * l - MURO; if (fuori > 0) { O.x -= l * Math.min(fuori, 0.07); F.x -= l * Math.min(fuori, 0.07); }      // contro il muro gli lascia lo spazio per passare
        while (F.k < quante && F.t >= 1.06 + F.k * 0.085) { togli(P, O, W * 0.07, 'lama', F); P.ev.push({ e: 'coltellata', i: O.i, x: O.x, n: F.k }); F.k++; }
        if (F.k >= quante && F.t >= 1.109 + quante * 0.085) { F.t = 1.62; F.n = 2; F.x0 = F.x; P.ev.push({ e: 'scatto', i: F.i, x: F.x }); }
      } else if (F.n === 2) {
        const k = Math.min(1, (F.t - 1.62) / 0.15); F.x = F.x0 + (O.x + l * 1.1 - F.x0) * k; F.z = 0.62 * Math.sin(k * Math.PI); if (k >= 1) { F.z = 0; F.n = 3; }
      } else if (F.n === 3 && F.t >= 2.1) {
        togli(P, O, W * 0.46, 'lamina', F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: true, tipo: 'lamina' }); vai(O, 'terra'); O.lato = l; O.vx = -l * 1.5; O.inv = 1.9; O.colpiPresi = 0; O.sanguina = 3; P.ev.push({ e: 'sanguina', i: O.i, x: O.x }); P.ev.push({ e: 'terra', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t;
      }
      if (F.n === 99 && F.t > F.fuga + 0.42) { F.z = 0; vai(F, 'fermo'); }
    },
    genos: function (P, F, O, prima) {                    // una scheggia d'ambra dall'orologio: chi la prende resta chiuso nella pietra e incassa il doppio
      F.vx = 0; if (prima < 0.26 && F.t >= 0.26) { P.onde.push({ da: F.i, x: F.x + F.lato * 0.4, v: F.lato * 13, t: 0 }); P.ev.push({ e: 'onda', i: F.i }); }
      if (F.t > 0.66) vai(F, 'fermo');
    },
    herzeg: function (P, F, O, prima) {                   // pianta la bandiera: finche' le sta vicino incassa meno, e intanto combatte a pugni
      F.vx = 0;
      if (prima < 0.42 && F.t >= 0.42) { F.asta = { x: Math.max(-MURO, Math.min(MURO, F.x + F.lato * 0.3)), t: T.patriaT * carisma(F) + 2, T: T.patriaT * carisma(F) + 2, lato: F.lato }; P.ev.push({ e: 'patria', i: F.i, x: F.asta.x }); }
      if (F.t > 0.75) vai(F, 'fermo');
    },
    johan: function (P, F, O, prima) {                    // Lego in culo: una manciata di mattoncini per terra, verso l'altro
      F.vx = 0; const dist = Math.abs(O.x - F.x);
      if (prima < 0.36 && F.t >= 0.36) { const d = Math.max(1.25, Math.min(2.7, Math.abs(O.x - F.x) - 0.15)); P.lego = P.lego.filter(function (m) { return m.da !== F.i; }); P.lego.push({ da: F.i, x: Math.max(-MURO, Math.min(MURO, F.x + F.lato * d)), t: 0, lato: F.lato }); P.ev.push({ e: 'lego', i: F.i }); }
      if (F.n === 0 && F.t >= 0.46) F.n = dist < 2.5 && ['terra', 'rialza', 'volato', 'ko'].indexOf(O.st) < 0 ? 1 : 2;      // e subito dopo uno spintone, che fa cadere sui mattoncini anche chi vola
      if (F.n === 1) { if (dist > 1.02) F.vx = F.lato * 5.4; if (F.t >= 0.54 && (dist <= 1.2 || F.t > 0.8)) { F.n = 3; F.fuga = F.t; F.vx = 0; P.ev.push({ e: 'spintone', i: F.i });
        if (dist <= 1.3 && O.y <= 0.45 && colpisci(P, F, O, { portata: 1.35, danno: T.lego * 0.1 * POTENZA * carisma(F) * F.base.mano, tipo: 'spinta', sicuro: true, durata: 0.4 }) && O.st !== 'ambra') { const m = P.lego.filter(function (q) { return q.da === F.i; })[0]; if (m) { scivola(P, m); O.vx = F.lato * 1.7; } } } }
      if (F.n === 2 && F.t > 0.72 || F.n === 3 && F.t > F.fuga + 0.32) vai(F, 'fermo');
    },
    arbi: function (P, F, O, prima) {                     // la faccia avvinghia l'altro fino all'orecchio, e canta
      F.vx = 0;
      if (F.n === 0 && prima < 0.46 && F.t >= 0.46) {
        if (O.y <= 0.45 && colpisci(P, F, O, { danno: T.facil * 0.12 * carisma(F) * POTENZA, tipo: 'stretta', lontano: true, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = false; O.y = O.vy = 0; F.n = 1; F.k = 0; P.ev.push({ e: 'avvinghiato', i: O.i, x: O.x }); }
        else { if (F.st !== 'avanti') return; if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); F.n = 99; F.fuga = F.t; }
      }
      if (F.n === 1) {
        if (prima < 0.95 && F.t >= 0.95) P.ev.push({ e: 'canta', i: F.i });
        while (F.k < 8 && F.t >= 1.05 + F.k * T.canto / 8) { togli(P, O, T.facil * 0.11 * carisma(F) * POTENZA, 'canto', F); F.k++; }
        if (F.t >= 1.0 + T.canto) { vai(O, 'colpito'); O.durata = O.stordito = 0.7; O.vx = F.lato * 0.6; O.inv = 0; F.n = 99; F.fuga = F.t; P.ev.push({ e: 'mollato', i: O.i, x: O.x }); }
      }
      if (F.n === 99 && F.t > F.fuga + 0.45) vai(F, 'fermo');
    },
    emma: function (P, F, O, prima) {                     // sparisce in una nuvola, riappare alle spalle, lo tira per i capelli e graffia
      F.vx = 0; if (prima === 0 || F.t <= DT * 1.5) F.da = F.lato; const l = F.da;
      if (F.t > 0.12 && F.t < 0.36) { F.inv = Math.max(F.inv, 0.05); const fuori = (O.x + l * 1.02) * l - MURO; if (fuori > 0 && O.y < 0.1) O.x -= l * Math.min(fuori, 0.11); }      // se dietro c'e' il muro l'altro viene tirato un passo avanti
      if (prima < 0.14 && F.t >= 0.14) P.ev.push({ e: 'sparisce', i: F.i, x: F.x });
      if (prima < 0.36 && F.t >= 0.36) { F.x = Math.max(-MURO, Math.min(MURO, O.x + l * 1.02)); F.lato = -l; P.ev.push({ e: 'riappare', i: F.i, x: F.x }); }
      if (prima < 0.46 && F.t >= 0.46) { F.n = colpisci(P, F, O, { portata: 1.35, danno: T.spalle * 0.4 * POTENZA * carisma(F) * F.base.mano, tipo: 'graffio', durata: 0.55 }) ? 1 : 0; if (F.st !== 'avanti') return; if (!F.n) P.ev.push({ e: 'vuoto', i: F.i }); }
      if (F.n === 1 && prima < 0.88 && F.t >= 0.88) { colpisci(P, F, O, { portata: 1.6, danno: T.spalle * 0.6 * POTENZA * carisma(F) * F.base.mano, tipo: 'graffio', forte: true, sicuro: true }); if (F.st !== 'avanti') return; F.n = 2; }
      if (F.t > (F.n ? 1.15 : 0.9)) vai(F, 'fermo');
    },
    ricky: function (P, F, O, prima) {                    // "Chiamo ammio cuggino": Genos entra alle spalle dell'altro e lo colpiscono insieme
      const G = P.cugino, l = F.lato;
      if (prima < 0.3 && F.t >= 0.3) { P.cugino = { da: F.i, x: O.x + l * 5.4, lato: -l, st: 'corre', t: 0, passo: 0, vx: 0 }; P.ev.push({ e: 'arriva', i: F.i }); }
      F.vx = 0; if (!G) { if (F.t > 0.6) vai(F, 'fermo'); return; }
      if (F.n === 0 && prima < 0.68 && F.t >= 0.68) {
        G.st = 'colpo'; G.t = 0;
        if (O.y <= 0.45 && colpisci(P, F, O, { danno: T.cugino * 0.2 * POTENZA * carisma(F), tipo: 'cugino', lontano: true, sicuro: true, durata: 0.5 }) && O.st !== 'ambra') { vai(O, 'preso'); O.para = false; O.y = O.vy = 0; F.n = 1; }
        else { if (O.y > 0.45) P.ev.push({ e: 'evitata', i: O.i, x: O.x }); F.n = 99; }
      }
      if (F.n >= 1 && F.n < 99) {                          // tenuto in mezzo: i tre prendono le distanze giuste, anche contro il muro
        const X = Math.max(-3.2, Math.min(3.2, O.x)); O.x += (X - O.x) * 0.2; F.x += (O.x - l * 1.2 - F.x) * 0.2;
        const dai = function (k, tipo) { togli(P, O, T.cugino * k * POTENZA * carisma(F) * F.base.mano, tipo, F); P.ev.push({ e: 'colpo', i: O.i, da: F.i, x: O.x, forte: false, tipo: tipo }); };
        if (F.n === 1 && F.t >= 0.96) { F.n = 2; dai(0.15, 'cugino'); }
        if (prima < 1.02 && F.t >= 1.02) { G.st = 'lancetta'; G.t = 0; P.ev.push({ e: 'lancetta', i: F.i }); }
        if (F.n === 2 && F.t >= 1.14) { F.n = 3; dai(0.15, 'cugino'); }
        if (prima < 1.46 && F.t >= 1.46) { G.st = 'via'; G.t = 0.1; }      // si scansa: l'altro sta per volare da quella parte
        if (F.n === 3 && F.t >= 1.28) { F.n = 4; dai(0.15, 'cugino'); }
        if (F.n === 4 && F.t >= 1.66) { F.n = 99; vai(O, 'colpito'); O.inv = 0; O.durata = 0.4; if (!colpisci(P, F, O, { danno: T.cugino * 0.35 * POTENZA * carisma(F) * F.base.mano, effetto: 'vola', forte: true, tipo: 'cugino', sicuro: true, lontano: true })) vai(O, 'fermo'); }
      }
      if (F.n === 99 && F.t > (O.st === 'volato' || O.st === 'terra' ? 1.95 : 1.25)) vai(F, 'fermo');
    },
    cappels: function (P, F, O, prima, I) {               // raffica in sedicesimi: 4 colpi, e altri 4 per ogni Colpisci a tempo (fino a 12)
      const Q = P.quarto / 4, d0 = Math.abs(F.x - O.x);
      if (F.t <= DT * 1.5) F.da = 0;
      if (!F.da) {      // prima gli arriva addosso, da qualunque distanza; se l'altro e' per terra aspetta che si rialzi, ma non piu' di tanto
        F.lato = O.x >= F.x ? 1 : -1; F.vx = d0 > 1.0 ? F.lato * 6.6 : 0;
        if (F.t < 0.24 || F.t < 0.62 && d0 > 1.12 || F.t < 0.9 && (O.st === 'terra' || O.st === 'rialza')) return;
        F.da = F.t; if (['fermo', 'colpito', 'colpo', 'calcio', 'spazzata', 'parola', 'tiro', 'avanti', 'speciale'].indexOf(O.st) >= 0) O.inv = 0;      // la protezione dopo una combo non vale contro la raffica
      }
      const A = F.da;
      F.vx = Math.abs(F.x - O.x) > 1.05 && F.n > 0 ? F.lato * 2.4 : 0;
      if (I.colpo && F.aTempo) { const b = Math.round(battuta(P)); if (b !== F.battuta && F.max < 12) { F.battuta = b; F.max += 4; P.ev.push({ e: 'allunga', i: F.i, n: F.max }); } }
      if (F.n < F.max && F.t >= A + F.n * Q) {
        F.n++; const fine = F.n === F.max, d = pugno(F) * T.extra * F.base.mano * carisma(F) * (F.n > 4 ? 0.85 : 1) * (fine ? 1.6 : 1);
        O.colpiPresi = 0; const si = colpisci(P, F, O, { portata: 1.35, danno: d, forte: fine, durata: 0.32, tipo: 'extra', sicuro: true });
        if (F.st !== 'avanti') return;
        if (si) P.ev.push({ e: 'sillaba', i: F.i, n: F.n }); else { P.ev.push({ e: 'vuoto', i: F.i }); F.max = F.n; }
      }
      if (F.n >= F.max && F.t > A + F.n * Q + 0.16) { vai(F, 'fermo'); F.cdColpo = 0.6; }
    }
  };
  // chi cammina, atterra o combatte sui mattoncini scivola e ci finisce seduto sopra. Chi para sta fermo con i piedi e non cade; chi salta li evita
  function scivola(P, m) {
    const O = P.f[1 - m.da]; m.via = true; if (O.st === 'parola' || O.st === 'speciale' || O.st === 'avanti') P.ev.push({ e: 'interrotto', i: O.i, x: O.x, che: O.st });
    P.ev.push({ e: 'scivola', i: O.i, x: O.x }); vai(O, 'terra'); O.para = false; O.y = O.vy = 0; O.vx = O.lato * 1.2; O.inv = 2; O.colpiPresi = 0; O.lego = 1; P.spine = P.spine.filter(function (q) { return q.i !== O.i; }); P.spine.push({ i: O.i, da: m.da, t: 0, n: 0 });
  }
  // la botta seduto e poi cinque punture, una dietro l'altra
  function spine(P) {
    P.spine.forEach(function (q) { const O = P.f[q.i], F = P.f[q.da]; q.t += DT; if (O.st !== 'terra') { q.n = 9; return; } if (q.t < 0.36 + q.n * 0.14) return;
      const W = T.lego * POTENZA * carisma(F) * F.base.mano; togli(P, O, W * (q.n ? 0.1 : 0.5), 'lego', F); P.ev.push({ e: q.n ? 'puntura' : 'seduto', i: O.i, x: O.x, k: q.n }); q.n++; });
    P.spine = P.spine.filter(function (q) { return q.n < 6; }); P.f.forEach(function (F) { if (F.lego && ['terra', 'rialza', 'ko'].indexOf(F.st) < 0) F.lego = 0; });
  }
  // il cugino corre dentro, colpisce, e se ne va correndo da dove e' venuto
  function cugino(P) {
    const G = P.cugino; if (!G) return; const F = P.f[G.da], O = P.f[1 - G.da]; G.t += DT; const x0 = G.x;
    const chiama = F.st === 'avanti' && F.id === 'ricky';
    if (G.st !== 'via' && (!chiama || (F.n === 99 && F.t > 1.05 && G.t > 0.5))) { G.st = 'via'; G.t = 0; }
    if (G.st === 'corre') { const m = O.x - G.lato * 1.22; G.x += Math.max(-12 * DT, Math.min(12 * DT, m - G.x)); }
    else if (G.st === 'via') { if (G.t > 0.12) G.x -= G.lato * 7.5 * DT; if (G.t > 1.1) { P.cugino = null; return; } }
    else G.x += (O.st === 'preso' ? (O.x - G.lato * 1.22 - G.x) * 0.25 : 0);
    G.vx = (G.x - x0) / DT; G.passo += Math.abs(G.vx) * DT;
  }
  // Zio Mauro corre dentro, porge, e se ne va da dove e' venuto
  function zio(P) {
    const Z = P.zio; if (!Z) return; const F = P.f[Z.da], x0 = Z.x; Z.t += DT;
    if (Z.st !== 'via' && (F.st !== 'avanti' || F.t > 1.12)) { Z.st = 'via'; Z.t = 0; }
    if (Z.st === 'corre') { const m = F.x - Z.lato * 0.98; Z.x += Math.max(-9 * DT, Math.min(9 * DT, m - Z.x)); if (Math.abs(m - Z.x) < 0.03) { Z.st = 'porge'; Z.t = 0; } }
    else if (Z.st === 'via') { if (Z.t > 0.1) Z.x -= Z.lato * 7 * DT; if (Z.t > 1.3) { P.zio = null; return; } }
    Z.vx = (Z.x - x0) / DT; Z.passo += Math.abs(Z.vx) * DT;
  }
  function bombe(P) {
    P.bombe.forEach(function (b) { b.t += DT; const k = Math.min(1, b.t / b.T); b.x = b.x0 + (b.x1 - b.x0) * k; b.y = 1.6 * (1 - k) + 0.09 * k + 4 * 0.95 * k * (1 - k);
      if (k < 1) return; b.via = true; const F = P.f[b.da], O = P.f[1 - b.da], l = F.lato; P.ev.push({ e: 'maradona', i: b.da, x: b.x1 }); if (Math.abs(O.x - b.x1) > 1.1) return;
      F.lato = Math.abs(O.x - b.x1) < 0.15 ? b.lato : O.x >= b.x1 ? 1 : -1; colpisci(P, F, O, { danno: T.bomba * POTENZA * carisma(F) * F.base.mano, effetto: 'vola', forte: true, tipo: 'bomba', sicuro: true, lontano: true }); F.lato = l; });
    P.bombe = P.bombe.filter(function (b) { return !b.via; });
  }
  function lacrime(P) {
    P.lacrime.forEach(function (l) { const O = P.f[1 - l.da], F = P.f[l.da], x0 = l.x; l.t += DT; l.x += l.v * DT; if (Math.abs(l.x) > 6.5) l.via = true;
      if (l.passata || (x0 - O.x) * (l.x - O.x) > 0) return; l.passata = true; if (['terra', 'rialza', 'ko', 'fontana', 'volato'].indexOf(O.st) >= 0 || O.y > 0.45) return;
      const g = F.lato; F.lato = l.v > 0 ? 1 : -1; if (O.st === 'fermo' && O.para) { l.via = true; if (!l.barra) P.ev.push({ e: 'spruzzo', i: O.i, x: O.x, para: true }); }
      const x1 = F.x, v1 = F.vx; if (colpisci(P, F, O, l.barra ? { danno: T.barra * l.m * POTENZA * carisma(F) * F.base.mano, tipo: l.rima ? 'rima' : 'barra', lontano: true, alto: true, durata: l.rima ? 0.5 : 0.24 } : { danno: T.lacrima * POTENZA * carisma(F) * F.base.mano, tipo: 'lacrima', lontano: true, alto: true, durata: 0.2 })) { l.via = true; if (l.barra) P.ev.push({ e: 'rimato', i: O.i, x: O.x, rima: l.rima }); else { if (O.st !== 'ambra') O.acido = T.acidoT; P.ev.push({ e: 'spruzzo', i: O.i, x: O.x }); } } F.x = x1; F.vx = v1; F.lato = g; });
    P.lacrime = P.lacrime.filter(function (l) { return !l.via; });
  }
  function palle(P) {
    P.palle.forEach(function (b) { b.t += DT; const k = Math.min(1, b.t / b.T); b.x = b.x0 + (b.x1 - b.x0) * k; b.y = 1.35 * (1 - k) + 0.75 * k + 4 * 0.7 * k * (1 - k);
      if (k < 1) return; b.via = true; const F = P.f[b.da], O = P.f[1 - b.da], l = F.lato, x1 = F.x, v1 = F.vx; P.ev.push({ e: 'scoppio', i: b.da, x: b.x1, k: b.k }); if (Math.abs(O.x - b.x1) > 0.62) return;
      F.lato = b.lato; colpisci(P, F, O, { danno: T.palla * (b.k === 2 ? 1.4 : 1) * POTENZA * carisma(F) * F.base.mano, effetto: b.k === 2 ? 'vola' : '', forte: b.k === 2, durata: 0.42, tipo: 'palla', sicuro: true, lontano: true }); F.lato = l; F.x = x1; F.vx = v1; });
    P.palle = P.palle.filter(function (b) { return !b.via; });
  }
  function pacchi(P) {
    P.pacchi.forEach(function (b) { b.t += DT; const k = Math.max(0, b.t / b.T); b.y = 5 * (1 - k * k); if (b.t < b.T) return; b.via = true; b.y = 0; P.ev.push({ e: 'pacco', x: b.x, i: b.da }); const F = P.f[b.da], O = P.f[1 - b.da], l = F.lato; if (b.g.preso || Math.abs(O.x - b.x) > 0.62 || O.y > 0.3) return;
      if (O.st === 'fermo' && O.para) { O.para = false; b.mezzo = true; }      // la parata non basta: attutisce soltanto
      F.lato = O.x >= F.x ? 1 : -1; if (colpisci(P, F, O, { danno: T.festa * (b.mezzo ? 0.6 : 1) * POTENZA * carisma(F) * F.base.mano, effetto: 'vola', forte: true, tipo: 'pacco', sicuro: true, lontano: true })) b.g.preso = true; F.lato = l; });
    P.pacchi = P.pacchi.filter(function (b) { return !b.via; });
  }
  // l'esercito di formiche: una colonna lunga CODA che corre raso terra. La parata non la ferma, sotto chi salta passa e basta
  const CODA = 1.75;
  function formiche(P) {
    P.formiche.forEach(function (a) { const F = P.f[a.da], O = P.f[1 - a.da], l = a.lato; a.t += DT;
      if (a.st === 'corre') { a.x += a.v * DT; const q = (a.x - O.x) * l;      // quanto la testa ha superato l'altro
        if (q > -0.12 && q < CODA && (O.x - a.x0) * l > -0.65) {
          if (O.y > 0.2) { if (!a.saltate) { a.saltate = true; P.ev.push({ e: 'schivata', i: O.i, x: O.x }); } }
          else if (O.inv <= 0 && ['terra', 'rialza', 'ko', 'fontana', 'volato', 'preso', 'vince', 'ambra'].indexOf(O.st) < 0 && !mangia(O) && !(O.st === 'ulti' && !O.base.calma)) {
            if (F.rabbia > 0 && !a.tirato) { a.tirato = true; if (P.caso() < T.sbaglia) { a.perse = true; P.ev.push({ e: 'mancato', i: F.i, x: O.x }); } }
            if (!a.perse) { if (O.st === 'parola' || O.st === 'ulti' || (O.st === 'speciale' && O.t < (miraDi(O) || 0.9)) || (O.st === 'avanti' && O.t < 0.36)) P.ev.push({ e: 'interrotto', i: O.i, x: O.x, che: O.st });
              vai(O, 'preso'); O.para = O.basso = false; O.fin = ''; O.gira = O.codaC = O.aSegno = false; O.y = O.vy = O.vx = 0; O.colpiPresi = 0; O.formiche = T.morsi; a.st = 'addosso'; a.t = 0; a.k = 0; P.ev.push({ e: 'assalite', i: O.i, x: O.x }); } } }
        if (Math.abs(a.x) > MURO + 3.4) a.via = true; }
      else if (a.st === 'addosso' && F.st === 'ulti' && F.n > 0) { O.formiche = 0; a.st = 'via'; a.t = 0; }      // arriva l'Ultimate: le formiche scappano
      else if (a.st === 'addosso') { O.formiche = Math.max(0.01, T.morsi - a.t);
        while (a.k < 10 && a.t >= 0.12 + a.k * (T.morsi - 0.2) / 10) { a.k++; togli(P, O, T.formiche / 10 * carisma(F) * POTENZA * F.base.mano, 'morso', F); P.ev.push({ e: 'morsa', i: O.i, x: O.x, k: a.k }); }
        if (a.t >= T.morsi) { O.formiche = 0; vai(O, 'colpito'); O.durata = 0.45; O.vx = 0; O.inv = 0.5; a.st = 'via'; a.t = 0; P.ev.push({ e: 'scrollate', i: O.i, x: O.x }); } }
      else if (a.t > 0.8) a.via = true; });
    P.formiche = P.formiche.filter(function (a) { return !a.via; });
  }
  function lego(P) {
    spine(P); P.lego.forEach(function (m) { const O = P.f[1 - m.da]; m.t += DT;
      if (m.t > 0.42 && Math.abs(O.x - m.x) < T.legoR && O.y < 0.12 && !O.base.vola && O.inv <= 0 && !(O.st === 'fermo' && O.para) && ['terra', 'rialza', 'preso', 'ko', 'fontana', 'volato', 'ulti', 'ambra', 'canto'].indexOf(O.st) < 0) scivola(P, m);
      else if (m.t > 11) { m.via = true; P.ev.push({ e: 'raccolti', i: m.da, x: m.x }); } });
    P.lego = P.lego.filter(function (m) { return !m.via; });
    P.f.forEach(function (F) { if (F.asta) { F.asta.t -= DT; if (F.asta.t <= 0) { P.ev.push({ e: 'ripresa', i: F.i, x: F.asta.x }); F.asta = null; } } });
  }

  // ---------- ultimate: sotto metà vita, una volta per round, si evitano parando o saltando ----------
  const DANNO_ULTI = 35 * POTENZA * 1.15;
  // Si salva chi para (o salta) entro un secondo dal lancio, anche se stava gia' parando: chi reagisce dopo la prende
  const RIFLESSI = 1;
  function riflessi(P, F, O) {
    if (O.st !== 'ulti' || O.base.calma || O.id === 'etapo' || F.salvo || O.t > (O.id === 'mubarak' ? 1.2 : RIFLESSI)) return;      // la Rivelazione non si para e non si salta
    if (F.para || (F.st === 'salto' && O.id !== 'kevin')) { F.salvo = true; P.ev.push({ e: 'salvo', i: F.i }); }
  }
  const inGuardia = function (F, O) { return !(F.fiacco > 0) && !(F.scoperto > 0) && F.salvo && O.st === 'ulti' && !O.base.calma && (!O.evitata || O.t < O.tEvita + 0.45); };
  function presa(P, F, O) {
    if (O.salvo || O.st === 'fontana' || mangia(O)) { F.evitata = true; F.tEvita = F.t; P.ev.push({ e: 'evitata', i: O.i, x: O.x }); return false; }
    return true;
  }
  const ULTI = {
    victor: function (P, F, O, prima) {                   // Jackpot: tre rulli sopra la testa. 20% tutto al massimo, 60% una vincita normale, 20% perde tutto. Lo ferma solo un calcio, finche' girano
      if (F.t <= DT * 1.5) { const r = P.caso(); F.quanti = r < 0.2 ? 2 : r < 0.8 ? 1 : 0; F.k = 0; P.ev.push({ e: 'slot', i: F.i, q: F.quanti }); }
      while (F.k < 3 && F.t >= 0.8 + F.k * 0.4) { F.k++; P.ev.push({ e: 'rullo', i: F.i, k: F.k, q: F.quanti }); }
      if (prima < 1.75 && F.t >= 1.75) { const b = F.base, q = F.quanti, B = { t: T.slot * (q ? carisma(F) / 1.2 : 1), tipo: q === 2 ? 'jackpot' : q ? 'vincita' : 'sfortuna' }; F.n = 9;
        FURTO.forEach(function (k) { B[k] = q === 2 ? Math.max(0, 20 - b[k]) : q ? (k === 'forza' || k === 'vel' || k === 'car' ? 4 : 0) : -5; }); F.buff = B;
        if (q === 2) F.vita = Math.min(b.vita, F.vita + T.slotCura); if (!q) F.scoperto = T.scoperto; P.ev.push({ e: 'potenzia', i: F.i, tipo: B.tipo }); }
      if (F.t > 2.2) vai(F, 'fermo');
    },
    mubarak: function (P, F, O, prima) {                  // Tramando nelle ombre: si spegne tutto e restano solo i suoi occhi. Quando torna la luce c'e' un demone gigante alle spalle dell'altro, e se lo mangia
      if (prima < 0.3 && F.t >= 0.3) P.ev.push({ e: 'spegne', i: F.i });
      if (prima < 1.2 && F.t >= 1.2 && presa(P, F, O)) { vai(O, 'preso'); O.para = O.basso = false; O.vy = 0; O.vx = 0; F.n = 1; F.punto = O.x; }
      if (F.n === 0) { if (F.t > 2.0) vai(F, 'fermo'); return; }
      O.y = Math.max(0, O.y - 3 * DT); const X = Math.max(-2.9, Math.min(2.9, F.punto)); O.x += (X - O.x) * 0.12; if ((O.x - F.x) * F.lato < 1.9) F.x = Math.max(-MURO, Math.min(MURO, F.x - F.lato * 2.4 * DT));
      if (prima < 2.05 && F.t >= 2.05) P.ev.push({ e: 'demone', i: F.i, x: O.x });
      if (prima < 3.0 && F.t >= 3.0) { togli(P, O, DANNO_ULTI * T.demone * 0.4 * carisma(F), 'demone', F); P.ev.push({ e: 'morso9', i: O.i, x: O.x, k: 0 }); F.n = 2; }
      if (F.n >= 2 && F.n < 5 && F.t >= 3.42 + (F.n - 2) * 0.34) { togli(P, O, DANNO_ULTI * T.demone * 0.2 * carisma(F), 'demone', F); P.ev.push({ e: 'morso9', i: O.i, x: O.x, k: F.n - 1 }); F.n++; }
      if (F.n === 5 && prima < 4.6 && F.t >= 4.6) { F.n = 6; P.ev.push({ e: 'sputato', i: O.i, x: O.x }); vai(O, 'volato'); O.y = 0.9; O.vy = 2.2; O.vx = -F.lato * 1.6; O.inv = 2.6; O.colpiPresi = 0; }
      if (F.t > 5.3) vai(F, 'fermo');
    },
    etapo: function (P, F, O, prima) {                    // La Rivelazione del Gran Zebb: a terra si accende un cerchio sotto l'altro, poi scende una colonna di luce. Parare e saltare non serve: bisogna uscirne
      if (F.n === 0) { if (F.t >= 0.45 && (['terra', 'rialza', 'volato', 'fontana'].indexOf(O.st) < 0 || F.t > 1.9)) { F.n = 1; F.da = F.t; F.punto = O.x; P.ev.push({ e: 'segno', i: F.i, x: O.x }); } }      // chi e' a terra ha il tempo di rialzarsi
      else if (F.n === 1 && F.t >= F.da + T.zebb) {
        F.da = F.t; F.k = 0; const si = Math.abs(O.x - F.punto) < T.raggioZebb && O.st !== 'fontana' && !mangia(O); P.ev.push({ e: 'colonna', i: F.i, x: F.punto, preso: si });
        if (si) { F.n = 2; vai(O, 'preso'); O.para = O.basso = false; O.vy = 0; O.fin = ''; } else { F.n = 3; F.evitata = true; F.tEvita = F.t; P.ev.push({ e: 'evitata', i: O.i, x: O.x }); }
      } else if (F.n === 2) { while (F.k < 8 && F.t >= F.da + 0.08 + F.k * 0.11) { togli(P, O, DANNO_ULTI * T.rivela / 8 * carisma(F), 'divino', F); F.k++; if (F.k === 8) { F.n = 3; abbatti(P, F, O); } } }
      if (F.n === 3 && F.t > F.da + 1.5) vai(F, 'fermo');
    },
    kevin: function (P, F, O, prima) {                    // Tempesta di rame: arriva Edo e insieme lanciano un tornado. Saltare non basta: si evita solo parando
      if (prima < 0.8 && F.t >= 0.8) P.ev.push({ e: 'tornado', i: F.i });
      if (prima < 1.1 && F.t >= 1.1) { P.ev.push({ e: 'vortice', i: F.i, x: O.x }); if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; O.vy = 0; F.n = 1; } }
      if (F.n >= 1 && F.n < 9) { O.vy = 0.25; O.y = 1.15 * Math.min(1, (F.t - 1.1) / 0.4); const X = Math.max(-3.4, Math.min(3.4, O.x)); O.x += (X - O.x) * 0.08;
        if (F.t >= 1.16 + F.n * 0.14) { togli(P, O, DANNO_ULTI / 8 * carisma(F), 'rame', F); P.ev.push({ e: 'tagliuzza', i: O.i, x: O.x, y: O.y, k: F.n }); F.n++; if (F.n === 9) { vai(O, 'volato'); O.vy = 2.4; O.vx = F.lato * 3.4; O.inv = 2.6; O.colpiPresi = 0; P.ev.push({ e: 'volato', i: O.i, x: O.x }); } } }
      if (F.t > 3.0) vai(F, 'fermo');
    },
    peter: function (P, F, O, prima) {                    // Raffica di ragnatele: lo avvolge, lo tira a se' e lo frusta con i fili di seta
      if (prima < 1.0 && F.t >= 1.0) { P.ev.push({ e: 'ragnatela', i: F.i, x: O.x }); if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n >= 1 && F.t > 1.35 && F.t < 1.85) { const x = F.x + F.lato * 1.05; O.x += (x - O.x) * 0.14; }
      if (F.n >= 1 && F.n < 7 && F.t >= 1.8 + F.n * 0.14) { togli(P, O, DANNO_ULTI / 6 * carisma(F), 'seta', F); P.ev.push({ e: 'frustata', i: O.i, x: O.x, k: F.n }); F.n++; if (F.n === 7) { P.ev.push({ e: 'strappo', i: O.i, x: O.x }); abbatti(P, F, O); } }
      if (F.t > (F.evitata ? 1.8 : 3.05)) vai(F, 'fermo');
    },
    kiai: function (P, F, O, prima) {                     // "E' qua la festa?": una a caso su cinque, +6 a una caratteristica. Se lo colpiscono prima, niente
      if (F.t <= DT * 1.5) F.quanti = Math.floor(P.caso() * 5);
      if (prima < 1.15 && F.t >= 1.15) { const q = FESTA[F.quanti]; F.buff = { car: 0, res: 0, forza: 0, vel: 0, mana: 0, t: T.sballo, tipo: 'festa', q: F.quanti }; F.buff[q[0]] = 6; if (q[0] === 'mana') F.spec = Math.min(1, F.spec + 0.5); P.ev.push({ e: 'potenzia', i: F.i, tipo: 'festa', q: F.quanti }); }
      if (F.t > 1.5) vai(F, 'fermo');
    },
    lorenza: function (P, F, O, prima) {                  // Urli ripetuti: cinque urli, ognuno piu' forte di quello prima
      for (let k = 0; k < 5; k++) { const q = 0.95 + k * 0.32; if (prima < q && F.t >= q) { P.ev.push({ e: 'urlo', i: F.i, n: k }); if (k === 0 && presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } if (F.n === k + 1) { togli(P, O, DANNO_ULTI * [0.12, 0.16, 0.2, 0.24, 0.28][k] * carisma(F), 'urlo', F); O.x += F.lato * (0.1 + 0.05 * k); F.n++; if (k === 4) abbatti(P, F, O); } } }
      if (F.t > 2.75) vai(F, 'fermo');
    },
    von: function (P, F, O, prima) {                      // la Bibbia Etapica: Dio con la parrucca si affaccia dal cielo e punta il dito
      if (prima < 0.35 && F.t >= 0.35) P.ev.push({ e: 'dio', i: F.i });
      if (prima < 1.1 && F.t >= 1.1) { P.ev.push({ e: 'raggioLuce', i: F.i, x: O.x }); if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n >= 1 && F.n < 9 && F.t >= 1.1 + F.n * 0.11) { togli(P, O, DANNO_ULTI / 8 * carisma(F), 'divino', F); F.n++; if (F.n === 9) abbatti(P, F, O); }
      if (F.t > 2.7) vai(F, 'fermo');
    },
    patryk: function (P, F, O, prima) {                   // UAHUUUU: un urlo che scaraventa via, piu' forte a ogni shot
      const s = F.shot, tot = [0.9, 0.95, 1, 1.1][s];
      if (prima < 1.0 && F.t >= 1.0) P.ev.push({ e: 'uahu', i: F.i, n: s });
      if (prima < 1.1 && F.t >= 1.1) { if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n >= 1 && F.n < 6) O.x += F.lato * 1.1 * DT;
      if (F.n >= 1 && F.n < 6 && F.t >= 1.12 + F.n * 0.09) { togli(P, O, DANNO_ULTI * tot / 5 * carisma(F), 'urlo', F); P.ev.push({ e: 'investe', i: O.i, x: O.x, lato: F.lato, n: s }); F.n++;
        if (F.n === 6) { vai(O, 'volato'); O.y = 0.02; O.vy = 4.6 + 0.8 * s; O.vx = F.lato * (3 + 1.6 * s); O.inv = 2.6; O.colpiPresi = 0; P.ev.push({ e: 'volato', i: O.i, x: O.x }); } }
      if (F.t > 2.3) vai(F, 'fermo');
    },
    genos: function (P, F, O, prima) {
      const R = T.raggione; if (prima < R && F.t >= R) { P.ev.push({ e: 'raggione', i: F.i }); F.ambrato = O.st === 'ambra'; if (presa(P, F, O)) { if (F.ambrato) P.ev.push({ e: 'ambrata', i: O.i, x: O.x }); vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n >= 1 && F.n < 9 && F.t >= R + F.n * 0.11) { togli(P, O, DANNO_ULTI * 1.1 / 8 * carisma(F) * (F.ambrato ? T.doppio : 1), 'raggio', F); O.x += F.lato * 0.07;      // nell'ambra il danno in piu' vale anche per l'Ultimate
 F.n++; if (F.n === 9) abbatti(P, F, O); }
      if (F.t > R + 1.3) vai(F, 'fermo');
    },
    herzeg: function (P, F, O, prima) {                   // la macchina arriva, lo fa salire, lo picchia fuori schermo, lo scarica
      if (prima < 1.15 && F.t >= 1.15) { if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n === 1 && F.t < 1.7) { const m = (F.x + O.x) / 2, k = F.lato * 0.45; F.x += (m - k - F.x) * 0.16; O.x += (m + k - O.x) * 0.16; }
      if (F.n >= 1 && F.n < 9 && F.t >= 2.5 + F.n * 0.16) { togli(P, O, 1.9 * DANNO_ULTI / 8 * carisma(F), 'botte', F); P.ev.push({ e: 'botta', i: O.i }); F.n++; }
      if (F.n === 9 && prima < 4.9 && F.t >= 4.9) { P.ev.push({ e: 'scaricato', i: O.i }); abbatti(P, F, O); }
      if (F.t > (F.evitata ? 2.1 : 5.4)) vai(F, 'fermo');
    },
    johan: function (P, F, O, prima) {
      if (prima < 0.55 && F.t >= 0.55) P.ev.push({ e: 'atterra', i: F.i });
      if (prima < 1.7 && F.t >= 1.7) { P.ev.push({ e: 'occhi', i: F.i }); if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n >= 1 && F.n < 9 && F.t >= 1.7 + F.n * 0.09) { togli(P, O, DANNO_ULTI / 8 * carisma(F), 'raggio', F); F.n++; if (F.n === 9) abbatti(P, F, O); }
      if (F.t > 3.1) vai(F, 'fermo');
    },
    arbi: function (P, F, O, prima) {                     // chiama la bike life: da 2 a 6 bambini in bici, e piu' ne arrivano piu' fa male
      if (F.t <= DT * 1.5) F.quanti = 2 + Math.floor(P.caso() * 5);
      const q = F.quanti, tot = [0, 0, 0.58, 0.76, 0.94, 1.1, 1.28][q];
      if (prima < 0.5 && F.t >= 0.5) P.ev.push({ e: 'bimbi', i: F.i, n: q });
      if (prima < 1.1 && F.t >= 1.1) { if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (F.n >= 1 && F.n <= q && F.t >= 1.2 + (F.n - 1) * 0.3) { togli(P, O, DANNO_ULTI * tot / q * carisma(F), 'bici', F); P.ev.push({ e: 'investito', i: O.i, x: O.x, k: F.n, lato: F.lato }); F.n++; if (F.n > q) { F.n = 99; abbatti(P, F, O); } }
      if (F.t > 1.2 + q * 0.3 + 0.75) vai(F, 'fermo');
    },
    emma: function (P, F, O, prima) {                     // si spegne la luce: dieci unghiate, poi lui cade e lei si guarda le unghie
      if (prima < 1.08 && F.t >= 1.08) { if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; F.da = F.lato; } }
      if (F.n >= 1 && F.n < 12 && F.t < 1.5) { const fuori = (O.x + F.da * 1.15) * F.da - MURO; if (fuori > 0) O.x -= F.da * Math.min(fuori, 0.09); }
      if (F.n >= 1 && prima < 1.5 && F.t >= 1.5) F.x = O.x + F.da * 1.15;
      if (F.n >= 1 && F.n <= 10 && F.t >= 1.15 + (F.n - 1) * 0.11) { togli(P, O, DANNO_ULTI / 10 * carisma(F), 'unghiata', F); P.ev.push({ e: 'unghiata', i: O.i, x: O.x, k: F.n }); F.n++; }
      if (F.n === 11 && F.t >= 2.55) { F.n = 12; O.lato = F.da; abbatti(P, F, O); O.vx = -F.da * 1.4; P.ev.push({ e: 'luce', i: F.i }); }
      if (F.t > (F.n >= 1 ? 3.35 : 1.7)) vai(F, 'fermo');
    },
    ricky: function (P, F, O, prima) {                    // dipinge il ritratto dell'altro su una tela gigante e la squarcia: il taglio lo prende davvero
      if (prima < 1.1 && F.t >= 1.1) { if (presa(P, F, O)) { vai(O, 'preso'); O.para = false; F.n = 1; } }
      if (prima < 2.0 && F.t >= 2.0) P.ev.push({ e: 'squarcio', i: F.i, preso: F.n >= 1 });
      [[2.0, 0.5], [2.14, 0.2], [2.28, 0.3]].forEach(function (z, k) { if (F.n === k + 1 && F.t >= z[0]) { togli(P, O, DANNO_ULTI * z[1] * carisma(F), 'tela', F); P.ev.push({ e: 'taglio', i: O.i, x: O.x, k: k }); F.n++; if (k === 2) abbatti(P, F, O); } });
      if (F.t > 2.9) vai(F, 'fermo');
    },
    cappels: function (P, F, O, prima) {                  // il panino: +3 Forza e +3 Velocità per 20 secondi. Solo un calcio lo ferma
      if (prima < 1.5 && F.t >= 1.5) { F.buff = { car: 0, res: 0, forza: 3, vel: 3, t: 20 * carisma(F), tipo: 'panino' }; P.ev.push({ e: 'potenzia', i: F.i, tipo: 'panino' }); }
      if (F.t > 1.8) vai(F, 'fermo');
    }
  };
  function abbatti(P, F, O) { vai(O, 'terra'); O.vx = F.lato * 2.6; O.inv = 2; P.ev.push({ e: 'terra', i: O.i, x: O.x }); }

  // ---------- un lottatore, un passo ----------
  const ebbro = function (F) { return 1 - T.ebbro * (F.shot || 0); };      // da ubriaco e' piu' forte e veloce, ma mette meno precisione in ogni singolo colpo
  const costo = function (F) { return F.base.mezza ? 0.5 : 1; };      // lo Speciale costa tutta la barra, ma a Herzeg ne basta mezza
  const prezzo = function (F) { return F.base.scambio ? [0.5, T.shot2, T.shot3, 9][F.shot] : 0.5; };      // il primo shot costa mezza barra, i successivi sempre di piu'
  // Colpisci e Calcio dipendono solo dalle statistiche (Forza e Destrezza). "mano", la taratura del singolo lottatore, pesa solo su mosse, Speciali e Ultimate
  const pugno = function (F) { return T.pugno * (T.fondo + stat(F, 'forza')) * ebbro(F); };
  const calcio = function (F) { return POTENZA * (T.calcio0 + T.calcio1 * stat(F, 'des')); };
  function muovi(P, F, O, I) {
    const lento = F.lento > 0 && F.st !== 'preso', dt = DT * (lento ? 0.45 : 1) * (F.id === 'mubarak' && F.st === 'ulti' && F.n === 0 && F.t > 0.65 && F.t < 1.1 ? 0.82 : 1), prima = F.t;      // Mubarak: il buio dura di piu' prima del morso, per lasciare il tempo di parare (1,3 s in tutto)
    F.t += dt; if (F.copia && F.st !== 'speciale' && F.st !== 'avanti') F.copia = '';
    ['cdTiro', 'cdParola', 'cdCalcio', 'cdColpo', 'asciutto'].forEach(function (k) { F[k] = Math.max(0, F[k] - dt); });
    ['rabbia', 'lento', 'confuso', 'stordito', 'bagnato', 'inv'].forEach(function (k) { F[k] = Math.max(0, F[k] - DT); });
    if (F.brucia > 0 && F.st !== 'ko') { const b0 = F.brucia; F.brucia = F.vita > 0 ? Math.max(0, F.brucia - DT) : 0; if (Math.floor(b0 / 0.4) !== Math.floor(F.brucia / 0.4)) togli(P, F, T.brucia / 5, 'fuoco', null); }
    if (F.acido > 0 && F.st !== 'ko') { const b0 = F.acido; F.acido = F.vita > 0 ? Math.max(0, F.acido - DT) : 0; if (Math.floor(b0 / 0.4) !== Math.floor(F.acido / 0.4)) togli(P, F, T.acido / 6, 'acido', null); }
    if (F.sanguina > 0 && F.st !== 'ko') { const b0 = F.sanguina; F.sanguina = F.vita > 0 ? Math.max(0, F.sanguina - DT) : 0; if (Math.floor(b0 / 0.5) !== Math.floor(F.sanguina / 0.5)) togli(P, F, T.sanguina / 6, 'emorragia', null); }
    if (F.buff.t > 0) { F.buff.t -= DT; if (F.buff.t <= 0) { P.ev.push({ e: 'finito', i: F.i, tipo: F.buff.tipo }); if (F.buff.tipo === 'polvere' && F.vita > 0) { F.fiacco = T.fiacco; P.ev.push({ e: 'intontito', i: F.i }); } } }
    if (F.dolce > 0) { F.dolce = Math.max(0, F.dolce - DT); if (F.dolce <= 0) P.ev.push({ e: 'finito', i: F.i, tipo: 'dolce' }); }
    if (F.furto > 0) { F.furto = Math.max(0, F.furto - DT); if (F.furto <= 0) P.ev.push({ e: 'finito', i: F.i, tipo: F.furtoV > 0 ? 'furto' : 'derubato' }); }
    if (F.scoperto > 0) { F.scoperto = Math.max(0, F.scoperto - DT); if (I.para) I = Object.assign({}, I, { para: false }); }      // ha perso tutto: per tre secondi non riesce nemmeno a parare
    if (F.fiacco > 0) { F.fiacco = Math.max(0, F.fiacco - DT); I = Object.assign({}, I, { colpo: false, calcio: false, parola: false, spec: false, mossa: false, ulti: false, para: false, su: false, basso: false }); if (F.fiacco <= 0) P.ev.push({ e: 'ripreso', i: F.i }); }      // intontito: puo' solo trascinarsi piano. Niente attacchi, parate, salti
    if (F.st !== 'preso' && F.st !== 'ko') { const s0 = F.spec; F.spec = Math.min(1, F.spec + DT / Math.max(11, 43 - 1.55 * stat(F, 'mana'))); if (s0 < 1 && F.spec >= 1) P.ev.push({ e: 'carico', i: F.i }); }
    if (I.colpo) { { const b = battuta(P); F.aTempo = Math.abs(b - Math.round(b)) < 0.235; } }

    let sx = I.sx, dx = I.dx;
    if (F.confuso > 0) { const q = sx; sx = dx; dx = q; }
    const puo = F.confuso <= 0;
    // scatto: due tocchi veloci nello stesso verso. Parte solo in piedi, non di continuo, e non da' invulnerabilita'
    { const m = (dx ? 1 : 0) - (sx ? 1 : 0); F.cdGuizzo = Math.max(0, F.cdGuizzo - dt); F.toccoT = Math.max(0, F.toccoT - DT); F.guizzo = F.st === 'fermo' ? Math.max(0, F.guizzo - dt) : 0;
      if (m !== F.toccoM) { F.toccoM = m; if (m) { if (m === F.toccoV && F.toccoT > 0 && F.cdGuizzo <= 0 && F.st === 'fermo' && F.y <= 0 && puo && F.fiacco <= 0 && !I.para && !I.basso) { F.guizzo = T.guizzo; F.guizzoV = m; F.cdGuizzo = T.guizzoPausa; F.toccoT = 0; P.ev.push({ e: 'guizzo', i: F.i, x: F.x, v: m }); } else { F.toccoV = m; F.toccoT = T.doppio2; } } } }
    F.para = false; F.basso = false; F.goffo = !!I.goffo;
    if (F.st === 'fermo' || F.st === 'salto') {
      if (F.st === 'fermo' && !(O.st === 'avanti' && O.id === 'emma' && O.t < 0.5)) F.lato = O.x >= F.x ? 1 : -1;      // alle spalle: non ha il tempo di girarsi
      const m = (dx ? 1 : 0) - (sx ? 1 : 0), v = (1.75 + 0.07 * stat(F, 'vel')) * (lento ? 0.45 : 1) * (F.fiacco > 0 ? 0.6 : 1) * (F.bagnato > 0 ? 0.88 : 1);
      if (F.st === 'fermo') {
        if ((puo && I.para) || inGuardia(F, O)) { F.para = true; F.vx *= 0.8; }
        if (F.para) { if (F.paraSu) F.paraT += dt; else { F.paraT = F.paraVecchia < 0.4 ? 9 : 0; F.paraSu = true; } F.paraVecchia = 0; } else { F.paraSu = false; F.paraVecchia += dt; F.paraT = 9; }
        if (puo && I.basso && !F.para && !I.su) { F.basso = true; F.vx *= 0.7; }      // si accuccia: i colpi alti passano sopra, calcio e spazzata lo prendono
        if (F.para || F.basso) F.guizzo = 0;      // fermo in guardia, o accucciato
        else if (F.guizzo > 0) { F.vx = F.guizzoV * T.guizzoV * (0.55 + 0.45 * F.guizzo / T.guizzo) * (lento ? 0.45 : 1); F.passo += F.vx * F.lato * dt * 0.35; }
        else { F.vx = m * v * (m * F.lato < 0 ? 0.85 : 1); F.passo += F.vx * F.lato * dt; }
        if (I.su && !F.para) { vai(F, 'salto'); F.vy = 5.7; F.vx = m * v * 1.25; P.ev.push({ e: 'salto', i: F.i }); }
        else if (puo && !F.para) {
          const d = Math.abs(F.x - O.x);
          if (I.ulti && F.ulti && sottoMeta(F)) { F.ulti = false; F.evitata = false; O.salvo = false; vai(F, 'ulti'); F.n = 0; F.vx = 0; F.inv = F.base.calma ? 0 : 6; P.ev.push({ e: 'ulti', i: F.i }); }
          else if (I.mossa && F.spec >= prezzo(F) && !F.asta && F.righe < 3) {
            if (F.base.scambio) { if (F.shot < 3) { F.spec -= prezzo(F); vai(F, 'speciale'); F.n = 0; F.vx = 0; P.ev.push({ e: 'speciale', i: F.i }); } }      // La Patatrakasa: il cicchetto costa mezza barra, il coltellino tutta
            else { F.spec -= 0.5; F.vx = 0; F.n = 0; F.max = 4; F.battuta = -1; F.colpito = false; vai(F, 'avanti'); P.ev.push({ e: 'avanti', i: F.i }); }
          }
          else if (I.spec && F.spec >= 1 && F.base.scambio) { F.spec = 0; F.vx = 0; F.n = 0; F.colpito = false; vai(F, 'avanti'); P.ev.push({ e: 'avanti', i: F.i }); }
          else if (I.spec && F.spec >= 1 && F.id === 'etapo') {      // Onniscenza: una Speciale a caso tra quelle di tutti gli altri, mai la stessa due volte di fila
            const tutti = Object.keys(C).filter(function (k) { return k !== 'etapo' && k !== F.ultima; }); F.copia = F.ultima = tutti[Math.floor(P.caso() * tutti.length)]; F.spec = 0; F.colpito = false; F.x0 = undefined; vai(F, C[F.copia].scambio ? 'avanti' : 'speciale'); F.n = 0; F.k = 0; F.vx = 0; P.ev.push({ e: 'speciale', i: F.i, copia: F.copia }); }
          else if (I.spec && F.spec >= costo(F) && F.shot < 3) { F.spec -= costo(F); vai(F, 'speciale'); F.n = 0; F.vx = 0; P.ev.push({ e: 'speciale', i: F.i }); }
          else if (I.parola && F.cdParola <= 0) { vai(F, 'parola'); F.vx = 0; P.ev.push({ e: 'parola', i: F.i }); }
          else if (I.calcio && F.cdCalcio <= 0 && (m * F.lato < 0 || F.basso)) { vai(F, 'spazzata'); F.vx = 0; P.ev.push({ e: 'spazzata', i: F.i }); }
          else if (I.calcio && F.cdCalcio <= 0) { F.fin = ''; vai(F, 'calcio'); F.vx = 0; P.ev.push({ e: 'calcio', i: F.i }); }
          else if (I.colpo && F.base.tiro && d > F.base.portata + (F.base.lontano || 0.75) && F.cdTiro <= 0) { vai(F, 'tiro'); F.vx = 0; }
          else if (I.colpo && F.cdColpo <= 0) { F.lungo = F.id === 'arbi' && d > T.lungo; vai(F, 'colpo'); F.n = 0; F.fin = ''; F.codaC = F.aSegno = F.gira = false; F.tempoColpo = F.aTempo; F.fila = 0; P.ev.push({ e: 'fendente', i: F.i, n: 0 }); }
        }
      } else if (puo && (I.colpo || I.calcio) && F.t > 0.08 && F.y > 0.25) {
        F.colpito = false; F.lato = O.x >= F.x ? 1 : -1;
        vai(F, 'volante'); F.vx = F.lato * 3.9; F.vy = Math.max(F.vy, 0.6); P.ev.push({ e: 'volante', i: F.i });
      }
    } else if (F.st === 'volante') {
      if (!F.colpito && F.t > 0.06 && Math.abs(F.x - O.x) < 0.98 && Math.abs(F.y - O.y) < 1.15) {
        F.colpito = true; if (colpisci(P, F, O, { danno: calcio(F) * T.volante, forte: true, tipo: 'calcio', alto: true })) F.vx *= 0.25; else if (F.st === 'volante') F.vx *= 0.35;
      }
    } else if (F.st === 'spazzata') {                     // bassa: si evita saltando, butta a terra
      F.vx = 0;
      if (prima < 0.27 && F.t >= 0.27) { if (O.y > 0.12 || !colpisci(P, F, O, { portata: 1.28, danno: calcio(F) * T.spazzata, effetto: 'terra', tipo: 'calcio' })) P.ev.push({ e: 'vuoto', i: F.i }); }
      if (F.st === 'spazzata' && F.t > 0.4 && O.st === 'terra' && O.spazzato) { vai(F, 'fermo'); F.cdCalcio = 0.45; F.cdColpo = 0; }      // riuscita: si puo' subito infierire
      if (F.st === 'spazzata' && F.t > 0.62) { vai(F, 'fermo'); F.cdCalcio = 1.1 * Math.min(F.base.fiato || 1, 2.35); F.cdColpo = Math.max(F.cdColpo, 0.3); }
    } else if (F.st === 'lancetta') {                     // Genos chiude la combo: l'ombrello gira come una lancetta gialla
      F.vx = Math.abs(F.x - O.x) > 1.05 ? F.lato * 2.2 : 0;
      [0.12, 0.25, 0.38].forEach(function (q, i) { if (F.st === 'lancetta' && prima < q && F.t >= q) colpisci(P, F, O, { portata: 1.5, danno: pugno(F) * T.lancetta, forte: i === 2, durata: 0.3, tipo: 'lancetta', sicuro: i > 0 }); });
      if (F.st === 'lancetta' && F.t > 0.62) { vai(F, 'fermo'); F.cdColpo = T.comboPausa; }
    } else if (F.st === 'nero') {                         // il raggio nero del telescopio di Kai: il danno viene dall'Intelletto
      F.vx = 0;
      if (prima < 0.2 && F.t >= 0.2) { P.ev.push({ e: 'nero', i: F.i, x: O.x }); colpisci(P, F, O, { danno: T.nero * (1 + stat(F, 'int') * 0.1) * POTENZA * F.base.mano, forte: true, tipo: 'nero', sicuro: true, lontano: true }); if (F.st !== 'nero') return; }
      if (F.t > 0.62) { vai(F, 'fermo'); F.cdColpo = T.comboPausa; }
    } else if (F.st === 'volato') { if (F.y <= 0 && F.t > 0.1) { vai(F, 'terra'); F.vx = 0; P.ev.push({ e: 'terra', i: F.i, x: F.x }); }
    } else if (F.st === 'colpo') {
      const ultimo = F.lungo || F.n >= colpiMax(F) - 1, rapido = (F.lungo ? 1.9 : 1) * (1 - 0.012 * (stat(F, 'vel') - 7)) * F.base.peso, piu = ultimo && F.base.finale || 0, A = 0.13 * rapido + piu, W = 0.25 * rapido + piu, E = (ultimo ? 0.52 : 0.36) * rapido + piu;      // "finale": il colpo che chiude parte piu' tardi, e chi sta subendo fa in tempo a parare
      const d = Math.abs(F.x - O.x);
      F.vx = F.id !== 'arbi' && F.t < A && d > (O.st === 'terra' && O.spazzato ? 0.45 : F.base.portata * 0.72) ? F.lato * 3.4 : F.id === 'peter' && ultimo && F.t >= A + 0.03 && F.t < A + 0.33 ? -F.lato * 2.6 : 0;      // il backflip di Peter lo riporta indietro
      if (I.colpo && F.t > 0.018) { F.coda = true; F.codaTempo = F.aTempo; }
      if (I.calcio && F.t > 0.018) F.codaC = true;
      if (prima < A && F.t >= A) {
        const n = F.n + 1, forte = F.n >= 2 && ultimo;
        const danno = (F.lungo ? T.daLontano : 1) * (F.base.combo || 1) * pugno(F) * (SCALA[Math.min(6, n)] - SCALA[Math.min(6, n) - 1]), gira = F.id === 'genos' && O.st !== 'terra' && forte && F.fin !== 'stordisce';
        F.aSegno = colpisci(P, F, O, { portata: F.base.portata + 0.12, danno: danno, forte: forte && !gira, tipo: 'colpo', aTempo: F.tempoColpo, effetto: F.fin, alto: F.n < 2 });
        if (F.aSegno) F.fila++; if (!F.aSegno) P.ev.push({ e: 'vuoto', i: F.i });
        else if (gira) F.gira = true;
        if (F.st !== 'colpo') { F.fin = ''; F.codaC = F.gira = false; return; }
      }
      if (F.gira && F.t >= W * 0.8) { F.gira = false; vai(F, 'lancetta'); P.ev.push({ e: 'lancetta', i: F.i }); return; }
      if (F.codaC && F.aSegno && !F.lungo && F.n < 2 && !F.fin && F.t >= W * 0.9) { F.fin = F.n === 0 ? 'medio' : 'vola'; F.codaC = F.aSegno = false; vai(F, 'calcio'); P.ev.push({ e: 'calcio', i: F.i }); return; }
      if (F.id === 'von' && F.coda && F.n === 1 && F.fila === 2 && F.t >= W) { vai(F, 'nero'); F.vx = 0; F.fila = 0; P.ev.push({ e: 'mira', i: F.i }); return; }      // tre a segno di fila: il terzo esce dal telescopio
      if (F.coda && !ultimo && F.t >= W) { const c = F.codaTempo; F.n++; F.t = 0; F.coda = false; F.tempoColpo = c; P.ev.push({ e: 'fendente', i: F.i, n: F.n }); }
      else if (F.t >= E || (F.t >= W + 0.02 && !F.gira && (I.para || I.su || I.basso)) || (ultimo && F.t >= W + 0.06 && (I.sx || I.dx))) { vai(F, 'fermo'); F.fin = ''; F.codaC = F.aSegno = false; F.cdColpo = F.lungo ? T.lungoPausa : ultimo ? T.comboPausa * (F.base.fiato || 1) : 0.3 * Math.min(F.base.fiato || 1, 2.35); }
    } else if (F.st === 'tiro') {
      F.vx = 0;
      if (prima < 0.24 && F.t >= 0.24) {
        F.cdTiro = F.base.ricarica || 3; const salta = O.y > 0.3; P.ev.push({ e: 'tiro', i: F.i, tipo: F.base.tiro, preso: !salta });
        if (!salta) colpisci(P, F, O, { danno: 5 * POTENZA * 1.25 * (F.base.spara || 1), tipo: F.base.tiro, durata: 0.25, lontano: true, alto: true });
      }
      if (F.t > 0.5 || (F.t > 0.34 && (I.para || I.su || I.basso))) vai(F, 'fermo');
    } else if (F.st === 'parola') {                       // l'insulto non toglie vita: brucia il mana, cioe' la barra dello speciale
      F.vx = 0;
      if (prima < T.frase && F.t >= T.frase) {
        F.cdParola = T.frasePausa;
        if (O.st !== 'ko' && O.st !== 'fontana') {
          let q = T.insulto * (3.2 * stat(F, 'car') - 2) / 100; const cr = P.caso() < 0.015 * stat(F, 'int'); if (cr) q *= 1.5;
          const tolto = Math.min(O.spec, q); O.spec -= tolto; P.ev.push({ e: 'offeso', i: O.i, x: O.x, quanto: tolto, critico: cr });
        }
      }
      if (F.t > T.fraseFine) vai(F, 'fermo');
    } else if (F.st === 'calcio') {                       // il calcio: lento ma pesante, il danno viene dalla Destrezza. Chi para perde la guardia
      const comboC = F.fin === 'medio' || F.fin === 'vola', A = comboC ? 0.17 : 0.26, d = Math.abs(F.x - O.x);
      if (F.fin === 'medio' && I.colpo && F.t > 0.03) F.coda = true;
      F.vx = O.st === 'terra' && O.spazzato ? (F.t < A && d > 0.45 ? F.lato * 3 : 0) : F.t > 0.1 && F.t < A && d > 0.95 ? F.lato * 2.6 : 0;
      if (prima < A && F.t >= A) {
        const guardia = O.st === 'fermo' && O.para && d < T.gamba && !perfetta(O), danno = calcio(F) * (F.fin === 'medio' ? 0.55 : F.fin === 'vola' ? 0.8 : 1);
        if (guardia) O.para = false;
        if (colpisci(P, F, O, { portata: T.gamba + (comboC ? 0.15 : 0), danno: guardia ? danno * 0.5 : danno, effetto: F.fin === 'vola' ? 'vola' : '', forte: !guardia && F.fin !== 'medio', durata: 0.62, tipo: 'calcio', sicuro: guardia })) { F.aSegno = true; if (guardia) P.ev.push({ e: 'guardia', i: O.i, x: O.x }); }
        else P.ev.push({ e: 'vuoto', i: F.i });
        if (F.st !== 'calcio') { F.fin = ''; return; }
      }
      if (F.fin === 'medio' && F.aSegno && F.coda && F.t > 0.3) { vai(F, 'colpo'); F.n = 2; F.fin = 'stordisce'; F.aSegno = F.codaC = F.gira = false; F.tempoColpo = F.aTempo; P.ev.push({ e: 'fendente', i: F.i, n: 2 }); return; }
      if (F.t > 0.55 || (F.t > A + 0.13 && !(F.fin === 'medio' && F.aSegno) && (I.para || I.su || I.basso))) { if (comboC) F.cdColpo = T.comboPausa * (F.base.fiato || 1); F.fin = ''; F.aSegno = false; vai(F, 'fermo'); F.cdCalcio = 0.75 * (F.base.fiato || 1); F.cdColpo = Math.max(F.cdColpo, 0.25); }
    } else if (F.st === 'avanti') AVANTI[chi(F)](P, F, O, prima, I);
    else if (F.st === 'speciale') SPECIALE[chi(F)](P, F, O, prima);
    else if (F.st === 'ulti') { F.vx = 0; ULTI[F.id](P, F, O, prima); if (F.st !== 'ulti') F.inv = 0.25; }
    else if (F.st === 'ambra') { F.vx = 0; if (F.t > F.durata && !(O.st === 'ulti' && O.id === 'genos' && O.t < T.raggione + 0.05)) { P.ev.push({ e: 'liberato', i: F.i, x: F.x }); vai(F, 'fermo'); F.inv = 0.6; F.colpiPresi = 0; } }
    else if (F.st === 'colpito') { F.vx *= 0.9; if (F.t > F.durata) { vai(F, 'fermo'); F.colpiPresi = 0; } }
    else if (F.st === 'schiva') { F.vx = -F.lato * 1.6 * Math.max(0, 1 - F.t / 0.28); if (F.t > 0.28) vai(F, 'fermo'); }
    else if (F.st === 'terra') { F.vx *= 0.92; if (F.t > (F.spazzato ? T.steso : 1.15) && F.vita > 0) { vai(F, 'rialza'); } }
    else if (F.st === 'rialza') { F.vx = 0; if (F.t > 0.45) { vai(F, 'fermo'); F.inv = 0.5; } }
    else if (F.st === 'fontana') {
      F.vx = 0; const u = F.t; const a = function (q) { return Math.max(0, Math.min(1, q)); };
      const k = u < 1.35 ? a(u / 0.55) : 1 - a((u - 1.35) / 0.5);
      F.x = 3.5 + (4.75 - 3.5) * k; F.z = -4.0 * k; F.y = u < 0.55 ? Math.sin(a(u / 0.55) * Math.PI) * 1.5 + 0.15 * k : u < 1.35 ? 0.15 : Math.sin(a((u - 1.35) / 0.5) * Math.PI) * 1.1 + 0.15 * k;
      if (prima < 0.55 && u >= 0.55) { P.ev.push({ e: 'tuffo', i: F.i }); F.bagnato = 9; }
      if (u > 1.85) { F.x = 3.5; F.y = F.z = 0; vai(F, 'fermo'); F.inv = 0.5; }
    } else if (F.st === 'preso' || F.st === 'ko' || F.st === 'vince') { F.vx *= 0.85; if (F.st === 'preso' && F.t > 0.15 && !(F.formiche > 0) && ['avanti', 'speciale', 'ulti'].indexOf(O.st) < 0) { vai(F, 'fermo'); F.inv = 0.3; } }      // chi lo teneva e' stato interrotto: si libera

    if (F.st === 'salto' || F.st === 'volante' || (F.y > 0 && F.st !== 'fontana')) {
      F.vy -= 15 * dt; F.y += F.vy * dt;
      if (F.y <= 0) { F.y = 0; F.vy = 0; if (F.st === 'salto' || F.st === 'volante') { const v0 = F.st === 'volante'; vai(F, 'fermo'); F.vx = 0; if (v0) F.cdColpo = F.cdCalcio = Math.max(F.cdColpo, 0.35); P.ev.push({ e: 'atterrato', i: F.i }); } }
    }
    riflessi(P, F, O);
    if (F.st !== 'fontana') F.x += F.vx * dt;
  }

  function separa(P) {
    const A = P.f[0], B = P.f[1];
    if (A.st === 'fontana' || B.st === 'fontana') { P.f.forEach(function (F) { if (F.st !== 'fontana') F.x = Math.max(-MURO, Math.min(MURO, F.x)); }); return; }
    const s = B.x >= A.x ? 1 : -1, d = Math.abs(B.x - A.x);
    const minimo = A.st === 'ambra' || B.st === 'ambra' ? 1.22 : A.para || B.para ||  A.st === 'lancetta' || B.st === 'lancetta' ? 1.05 : A.st === 'avanti' || B.st === 'avanti' ? 0.98 : (A.st === 'terra' && A.spazzato || B.st === 'terra' && B.spazzato) && (A.st === 'colpo' || B.st === 'colpo' || A.st === 'calcio' || B.st === 'calcio') ? 0.42 : 0.72;                          // ombrello, asta e braccia hanno bisogno di spazio
    if (d < minimo && Math.abs(A.y - B.y) < 1.0 && Math.abs(A.z - B.z) < 0.05) { const q = Math.min(0.05, (minimo - d) / 2); A.x -= A.st === 'ambra' ? 0 : B.st === 'ambra' ? s * q * 2 : s * q; B.x += B.st === 'ambra' ? 0 : A.st === 'ambra' ? s * q * 2 : s * q; }
    if (d > SEPARA) { const q = (d - SEPARA) / 2; A.x += s * q; B.x -= s * q; }
    P.f.forEach(function (F, i) {
      const O = P.f[1 - i];
      if (Math.abs(F.x) > MURO) { const v = Math.sign(F.x) * MURO, r = F.x - v; F.x = v; if (Math.abs(F.x - O.x) < 0.72) O.x -= r; }
    });
  }

  // ---------- Umiliazione Letale: all'ultimo colpo dell'ultimo round. Tre secondi per premere Ultimate, se no e' un KO normale ----------
  // d: a che distanza si mette, dur: quanto dura la scena, ev: i momenti che la vista e i suoni devono sapere
  const UM = SB.UMILIAZIONI = {
    genos: { nome: 'Pioggia dorata', d: 1.05, dur: 5.6, ev: [[0.95, 'getto'], [1.2, 'urla'], [1.5, 'scioglie'], [4.0, 'basta']] },
    johan2: { nome: 'Cannone di Lego', d: 3.0, dur: 5.8, ev: [[0.5, 'monta'], [1.95, 'carica'], [2.65, 'spara'], [3.95, 'cenere'], [4.6, 'smonta']] },
    johan: { nome: 'Martello di Lego', d: 1.7, m: 0.4, dur: 6.6, ev: [[0.45, 'monta'], [0.6, 'inchinati'], [3.0, 'fischiaL'], [3.2, 'martello'], [5.0, 'smonta']] },
    herzeg: { nome: 'Spiedino bosniaco', d: 1.7, dur: 4.8, ev: [[0.72, 'infilza'], [1.1, 'alza'], [1.95, 'pianta']] },
    ricky: { nome: 'Statua di marmo', d: 1.25, dur: 6.4, ev: [[0.55, 'pennella'], [1.0, 'pennella'], [1.45, 'pennella'], [2.0, 'piedistallo'], [3.45, 'piccione'], [4.75, 'splat']] },
    emma: { nome: 'Nuovo look', d: 0.88, dur: 6.3, ev: [[0.5, 'salone'], [1.2, 'salone'], [2.0, 'voce'], [2.15, 'tadaa'], [3.36, 'zebedei'], [4.45, 'sviene'], [4.85, 'crollo'], [5.1, 'soffia']] },
    arbi: { nome: 'Inghiottito', d: 1.45, dur: 5.8, ev: [[0.55, 'bocca'], [1.35, 'risucchio'], [2.0, 'gnam'], [2.45, 'mastica'], [3.45, 'rutto'], [4.05, 'sputa']] },
    lorenza: { nome: 'Formato tascabile', d: 0.8, dur: 5.6, ev: [[0.8, 'pesta'], [1.3, 'pesta'], [1.8, 'pesta'], [3.0, 'pat'], [3.4, 'pat']] },
    peter: { nome: 'Fototessera', d: 2.3, m: 0.9, dur: 6.0, ev: [[0.5, 'pannello'], [0.95, 'mitraglia'], [3.45, 'foto'], [4.1, 'asse'], [4.55, 'crollo']] },
    kevin: { nome: 'Raccolta differenziata', d: 0.95, m: 1.5, dur: 5.8, ev: [[0.5, 'spoglia'], [1.35, 'lega'], [2.0, 'cassonetto'], [3.1, 'lancio'], [3.72, 'coperchio']] },
    victor: { nome: 'Te li ridò domani', d: 0.8, m: 1.55, dur: 8.6, ev: [[0.6, 'svuotaV'], [0.98, 'svuotaV'], [1.36, 'svuotaV'], [1.74, 'svuotaV'], [2.12, 'svuotaV'], [2.5, 'cassaV'], [2.95, 'crollo'], [3.95, 'scriveV'], [4.95, 'attaccaV'], [5.85, 'zittoV'], [6.65, 'puntaV'], [7.0, 'puntaV'], [7.35, 'puntaV'], [7.7, 'puntaV'], [8.05, 'puntaV']] },      // lo svuota di tutto, gli lascia un pagherò addosso e se ne va in punta di piedi
    von: { nome: 'Mille anni', d: 1.2, m: 1.0, dur: 11.0, ev: [[0.55, 'scansiona'], [1.3, 'copia'], [2.12, 'botta'], [2.5, 'crollo'], [3.0, 'tv'], [3.3, 'voce'], [3.4, 'aspira'], [4.0, 'accende'], [4.9, 'dentro'], [5.87, 'bomba'], [6.05, 'bomba'], [6.25, 'centrifuga'], [6.8, 'fuoco'], [7.35, 'pietra'], [7.9, 'anni'], [9.0, 'fuori']] },
    cappels2: { nome: 'Fumo passivo', d: 1.75, dur: 7.4, ev: [[0.55, 'tira'], [2.55, 'espira'], [4.1, 'decolla'], [4.55, 'ride'], [5.7, 'tiretto'], [6.35, 'sbuffo']] },      // la seconda di Cappels: si sceglie col tasto Speciale
    herzeg2: { nome: 'Tiro salvezza', d: 1.7, m: 0.9, dur: 12.45, ev: [[1.0, 'mappaD'], [2.95, 'salvezza'], [5.2, 'rotolaD'], [6.4, 'unoD'], [7.45, 'muori'], [9.07, 'inciampaD'], [9.6, 'schiacciaD'], [10.25, 'cartaD'], [11.1, 'strappaD']] },      // la seconda di Herzeg: l'arena e' una mappa, lui e' il Master
    genos2: { nome: 'Torna all\'asilo', d: 1.6, dur: 10.3, ev: [[0.5, 'orologio'], [0.95, 'indietro'], [3.4, 'piccolo'], [3.62, 'plop'], [4.62, 'ciuccio'], [4.8, 'ue'], [5.4, 'ue'], [5.85, 'puzza'], [6.6, 'ue'], [7.8, 'ue'], [8.4, 'mamma'], [9.0, 'ue'], [9.6, 'ue']] },      // la seconda di Genos: l'orologio torna indietro e il nemico con lui
    etapo: { nome: 'Nuovo fedele', d: 1.75, m: 0.7, dur: 9.0, ev: [[0.5, 'sguardo'], [0.75, 'inginocchia'], [1.5, 'grazia'], [1.62, 'canzone'], [2.6, 'ricci'], [3.4, 'felpa'], [4.6, 'illumina'], [5.3, 'ascende'], [7.0, 'arma'], [7.75, 'afferra']] },
    patryk: { nome: 'Offro io', d: 0.62, m: 0.5, dur: 8.6, ev: [[0.5, 'offre'], [1.25, 'glu'], [1.7, 'glu'], [2.15, 'glu'], [2.6, 'glu'], [3.05, 'glu'], [3.72, 'hic'], [4.5, 'hic'], [5.28, 'pat'], [5.34, 'sgonfia'], [6.75, 'stella'], [7.5, 'cin']] },      // lo fa bere finche' si gonfia come un palloncino, poi basta un dito e vola via
    kiai: { nome: 'Smutandata', d: 0.66, m: 0.9, dur: 8.4, ev: [[0.5, 'giralo'], [1.3, 'tiraM'], [1.72, 'tiraM'], [2.14, 'tiraM'], [2.76, 'schioccoM'], [3.15, 'fastidio'], [4.95, 'piange'], [5.7, 'corre'], [6.3, 'piange'], [7.4, 'piange']] },      // gli tira le mutande fin sopra la testa, e lui scappa piangendo
    mubarak: { nome: 'Sotto terra', d: 1.7, m: 0.4, dur: 7.6, ev: [[0.5, 'evocaM'], [1.0, 'maniO'], [1.5, 'agguanta'], [2.1, 'strattoneO'], [2.95, 'strattoneO'], [3.8, 'strattoneO'], [4.55, 'chiudeO'], [5.35, 'scarpaO'], [6.3, 'polvereO']] },      // la sua stessa ombra lo afferra e lo trascina nel pavimento: ne esce solo la scarpa
    cappels: { nome: 'Giù le braghe', d: 0.82, dur: 4.9, ev: [[0.86, 'braghe'], [1.35, 'ride'], [2.25, 'scappa']] }
  };
  function finisci(P, morto, v) {
    P.f.forEach(function (F) { F.lento = F.confuso = 0; if (F.formiche > 0) { F.formiche = 0; if (F.st === 'preso') vai(F, 'fermo'); } if (F.vita <= 0) { const giu = F.st === 'terra' || F.st === 'barcolla' && F.t < 0.3; vai(F, 'ko'); F.giaGiu = giu; F.vx = -F.lato * 2.2; } });
    P.fase = 'fine'; P.tf = 0; svuota(P); P.ev.push({ e: morto ? 'ko' : 'tempo', v: v }); }
  function svuota(P) { P.onde = []; P.lego = []; P.spine = []; P.bombe = []; P.lacrime = []; P.pacchi = []; P.palle = []; P.formiche = []; }
  function umilia(P, in0, in1) {
    const v = P.vincitore, W = P.f[v], L = P.f[1 - v], I = v ? in1 : in0;
    if (!P.um) {
      if (!P.premuto && P.tf > 0.25) { if (I.ulti) P.premuto = 1; else if (I.spec && UM[W.id + '2']) P.premuto = 2; }
      if (P.premuto && W.st === 'fermo' && W.y <= 0 && L.y <= 0 && L.t > (L.giaGiu ? 0.75 : 0.3)) {
        const id9 = P.premuto === 2 ? W.id + '2' : W.id, U = UM[id9], l = L.x >= W.x ? 1 : -1, b = MURO - (W.id === 'herzeg' ? 0.85 : 0.1), c1 = MURO - (U.m || 0), x1 = Math.max(-b, Math.min(b, Math.max(-c1, Math.min(c1, L.x)) - l * U.d));
        P.um = { v: v, id: id9, t: 0, lato: l, k: 0, a: W.x, b: x1, c: L.x, e: x1 + l * U.d }; W.asta = null; W.lato = l; L.lato = -l; W.vx = L.vx = 0; vai(W, 'umilia'); vai(L, 'umiliato'); L.stordito = 0; P.ev.push({ e: 'umiliazione', i: v });
      } else if (P.tf > 3 && !P.premuto || P.tf > 5) finisci(P, true, v);
      return; }
    const u = P.um, U = UM[u.id], t0 = u.t; u.t += DT; const q = Math.min(1, u.t / 0.45), k = q * q * (3 - 2 * q); W.x = u.a + (u.b - u.a) * k; L.x = u.c + (u.e - u.c) * k; W.y = Math.abs(u.b - u.a) > 0.6 ? 0.55 * q * (1 - q) * 4 * 0.6 : 0; W.vy = 0;
    if (u.id === 'herzeg' && u.t > 2.05) { const z = Math.min(1, (u.t - 2.05) / 0.6); W.x = u.b - u.lato * 0.78 * z * (2 - z); }
    if (u.id === 'cappels' && u.t > 1.0) { const z = Math.min(1, (u.t - 1.0) / 0.35); W.x = u.b - u.lato * 0.42 * z * (2 - z); }
    if (u.id === 'von' && u.t < 1.9) { const z = Math.max(0, Math.min(1, (u.t - 1.5) / 0.35)); W.x -= u.lato * 0.62 * k * (1 - z * z * (3 - 2 * z)); }      // indietro per guardare dal telescopio, poi un passo e la botta
    if (u.id === 'victor' && u.t > 3.1) { const f = function (a, d) { const z = Math.max(0, Math.min(1, (u.t - a) / d)); return z * z * (3 - 2 * z); }; W.x = u.b + u.lato * ((U.d + 1.1) * f(3.1, 0.75) - 3.1 * f(6.6, 1.9)); if (u.t > 6.46) W.lato = -u.lato; }
    if (u.id === 'patryk' && u.t > 1.4) { const z = Math.min(1, (u.t - 1.4) / 1.8); W.x = u.b - u.lato * 0.24 * z * (2 - z); }
    if (u.id === 'kiai' && u.t > 2.85) { const z = Math.min(1, (u.t - 2.85) / 0.4); W.x = u.b - u.lato * 0.38 * z * (2 - z); }
    if (u.id === 'von' && u.t > 2.6) { const z = Math.min(1, (u.t - 2.6) / 0.4); W.x = u.b - u.lato * 0.4 * z * (2 - z); }
    if (u.id === 'ricky' && u.t > 1.95) { const z = Math.min(1, (u.t - 1.95) / 0.5); W.x = u.b - u.lato * 0.45 * z * (2 - z); }
    while (u.k < U.ev.length && u.t >= U.ev[u.k][0]) { P.ev.push({ e: 'scena', i: v, che: U.ev[u.k][1] }); u.k++; }
    if (u.t >= U.dur) { vai(W, 'fermo'); W.y = 0; L.st = 'sparito'; L.t = 0; if (u.id === 'herzeg') W.asta = { x: u.b, t: 99, T: 99, lato: u.lato, um: true }; P.fase = 'fine'; P.tf = 0; P.vinti[v]++; P.ev.push({ e: 'umiliato', v: v }); }
  }

  const NIENTE = { sx: false, dx: false, su: false, para: false, basso: false, colpo: false, parola: false, calcio: false, spec: false, mossa: false, goffo: false, ulti: false };

  // ---------- l'arena interviene: ogni 20-25 secondi, con l'avviso. Chi e' li' si fa male, chiunque sia ----------
  // cade: un segno a terra, bisogna spostarsi. rotola: attraversa tutto, bisogna saltare. Parare riduce il danno
  const EVENTI = [
    { nome: 'Cannonata!', tipo: 'cade', T: 2.5, r: 0.68 }, { nome: 'Cade una stella!', tipo: 'cade', T: 2.5, r: 0.60 }, { nome: 'Occhio alla toma!', tipo: 'rotola', T: 1.8, v: 3.2 }, { nome: 'Rotoballa!', tipo: 'rotola', T: 1.8, v: 3.0 },
    { nome: 'Alza il volume!', tipo: 'rotola', T: 1.8, v: 3.6 }, { nome: 'Vola un boccale!', tipo: 'cade', T: 2.5, r: 0.60 }, { nome: 'Luce dal cielo!', tipo: 'cade', T: 2.5, r: 0.64 }, { nome: 'L\'ombra sale!', tipo: 'cade', T: 2.5, r: 0.64 }];
  const FERMI = ['preso', 'ulti', 'speciale', 'avanti', 'ambra', 'fontana'];
  function investi(P, O, x, l) {
    if (O.inv > 0 || ['terra', 'rialza', 'preso', 'ko', 'fontana', 'volato', 'ambra'].indexOf(O.st) >= 0 || O.vita <= 0 || O.st === 'ulti' && !O.base.calma) return;
    if (O.st === 'fermo' && O.para) { togli(P, O, T.arena * 0.35, 'arena'); P.ev.push({ e: 'parata', i: O.i, x: O.x }); O.vx = l * 1.6; return; }
    togli(P, O, T.arena, 'arena'); P.ev.push({ e: 'investito', i: O.i, x: O.x, y: 0.8, l: l });
    if (O.st === 'speciale' || O.st === 'avanti' || O.st === 'ulti') return;      // chi sta facendo una mossa si fa male ma non la perde
    vai(O, 'terra'); O.para = O.basso = false; O.fin = ''; O.gira = O.codaC = O.aSegno = false; O.y = O.vy = 0; O.vx = l * 1.8; O.inv = 1.9; O.colpiPresi = 0; P.ev.push({ e: 'terra', i: O.i, x: O.x });
  }
  function eventi(P) {
    let E = P.evento;
    if (!E) {
      if (!P.evT) P.evT = 10 + P.caso() * 5; P.evT -= DT; if (P.evT > 0.02 || P.tempo < 4) { if (P.evT < 0.03) P.evT = 0.03; return; }
      if (P.f.some(function (F) { return FERMI.indexOf(F.st) >= 0; }) || P.onde.length || P.formiche.length) { P.evT = 0.03; return; }
      const Q = EVENTI[P.arena] || EVENTI[0], F = P.f[P.caso() < 0.5 ? 0 : 1], l = P.caso() < 0.5 ? 1 : -1;
      E = P.evento = { t: 0, tipo: Q.tipo, arena: P.arena, T: Q.T, r: Q.r || 0.5, v: (Q.v || 0) * l, x: Q.tipo === 'cade' ? Math.max(-MURO + 0.3, Math.min(MURO - 0.3, F.x)) : -l * 6.4, presi: [false, false] };
      P.ev.push({ e: 'attento', x: E.x, nome: Q.nome, tipo: Q.tipo, arena: P.arena, lato: l }); return;
    }
    const prima = E.t; E.t += DT;
    if (E.tipo === 'cade') { if (prima < E.T && E.t >= E.T) { P.ev.push({ e: 'botto', x: E.x, arena: E.arena }); P.f.forEach(function (O) { if (Math.abs(O.x - E.x) < E.r && O.y < 1.1) investi(P, O, E.x, O.x >= E.x ? 1 : -1); }); } if (E.t > E.T + 0.9) { P.evento = null; P.evT = 18 + P.caso() * 5; } return; }
    if (E.t < E.T) return; if (prima < E.T) P.ev.push({ e: 'rotola', arena: E.arena, lato: E.v > 0 ? 1 : -1 });
    const x0 = E.x; E.x += E.v * DT; P.f.forEach(function (O, i) { if (!E.presi[i] && (x0 - O.x) * (E.x - O.x) <= 0) { E.presi[i] = true; if (O.y > 0.18) P.ev.push({ e: 'schivata', i: i, x: O.x }); else investi(P, O, E.x, E.v > 0 ? 1 : -1); } });
    if (Math.abs(E.x) > 7) { P.evento = null; P.evT = 17 + P.caso() * 5; }
  }
  // allenamento: il secondo lottatore e' un sacco. Non muore, non schiva, incassa come uno con la Resistenza media
  function allena(P) {
    P.allena = true; const B = P.f[1], A = P.f[0]; B.base = Object.assign({}, C.johan, { nome: 'Sacco', des: 0, res: 12, int: 0, car: 10, vita: 5000, tiro: null, bassa: 0 }); B.vita = 5000; A.spec = 1; A.sempre = true; A.x = -0.9; B.x = 0.7; return P;
  }
  function sulSacco(P) { const A = P.f[0], B = P.f[1]; P.tempo = 99; B.vita = B.base.vita; A.vita = Math.max(A.vita, A.base.vita); A.ulti = true; if (A.st === 'fermo') A.spec = Math.min(1, A.spec + DT * 0.9); if (B.st === 'fermo' && Math.abs(B.x) > 1.6 && Math.abs(A.x - B.x) > 0.9) B.x -= Math.sign(B.x) * DT * 0.6; }

  function passo(P, in0, in1) {
    P.t += DT; P.tf += DT;
    if (P.fase === 'intro') { if (P.tf > 1.9) { P.fase = 'lotta'; P.tf = 0; P.ev.push({ e: 'via' }); } P.f.forEach(function (F) { F.t += DT; }); return; }
    const lotta = P.fase === 'lotta', A = P.f[0], B = P.f[1];
    muovi(P, A, B, lotta ? in0 : NIENTE); muovi(P, B, A, lotta ? in1 : NIENTE);
    for (let i = P.onde.length - 1; i >= 0; i--) {
      const o = P.onde[i], O = P.f[1 - o.da], x0 = o.x; o.t += DT; o.x += o.v * DT;
      if ((x0 - O.x) * (o.x - O.x) <= 0 && !o.finita) {
        o.finita = true;
        if (P.f[o.da].rabbia > 0 && P.caso() < T.sbaglia) P.ev.push({ e: 'mancato', i: o.da, x: O.x });
        else if (O.y > 0.3 || (O.st === 'fermo' && O.para)) P.ev.push({ e: O.y > 0.3 ? 'schivata' : 'parata', i: O.i, x: O.x });
        else if (['ko', 'fontana', 'terra', 'rialza', 'volato', 'preso', 'vince'].indexOf(O.st) < 0 && !mangia(O) && !(O.st === 'ulti' && !O.base.calma)) {
          if (O.st === 'parola' || O.st === 'ulti' || (O.st === 'speciale' && O.t < (miraDi(O) || 0.9))) P.ev.push({ e: 'interrotto', i: O.i, x: O.x, che: O.st });
          vai(O, 'ambra'); O.durata = T.ambra * carisma(P.f[o.da]); O.para = false; O.fin = ''; O.gira = O.codaC = O.aSegno = false; O.y = O.vy = O.vx = 0; O.inv = O.stordito = O.confuso = 0; O.colpiPresi = 0;
          P.ev.push({ e: 'ambra', i: O.i, x: O.x }); P.onde.splice(i, 1); continue; }
      }
      if (Math.abs(o.x) > 7) P.onde.splice(i, 1);
    }
    if (lotta) { lego(P); bombe(P); lacrime(P); pacchi(P); palle(P); formiche(P); if (P.allena) sulSacco(P); else if (P.eventi) eventi(P); } cugino(P); zio(P);
    separa(P);
    if (lotta) {
      const cine = P.f.some(function (F) { return F.st === 'preso' || F.st === 'ulti'; });
      if (!cine) P.tempo = Math.max(0, P.tempo - DT);
      const morto = P.f.filter(function (F) { return F.vita <= 0 && F.st !== 'preso'; });
      if (morto.length || (P.tempo <= 0 && !cine)) {
        let v = -1;
        if (morto.length === 1) v = 1 - morto[0].i;
        else if (!morto.length) { const a = A.vita / A.base.vita, b = B.vita / B.base.vita; v = Math.abs(a - b) < 0.005 ? -1 : a > b ? 0 : 1; }
        P.vincitore = v;
        if (morto.length === 1 && v >= 0 && UM[P.f[v].id] && P.vinti[v] >= 1) {      // era il colpo decisivo: tocca a chi vince
          const L = morto[0], giu = L.st === 'terra' || L.st === 'volato'; L.lento = L.confuso = L.brucia = L.acido = L.sanguina = L.fiacco = 0; L.formiche = 0; L.asta = null; L.para = L.basso = false; vai(L, 'barcolla'); L.giaGiu = giu; L.vx = 0; L.inv = 99; L.stordito = 99;
          P.fase = 'umilia'; P.tf = 0; P.um = null; P.premuto = false; svuota(P); P.ev.push({ e: 'umiliabile', i: v });
        } else { if (v >= 0) P.vinti[v]++; finisci(P, morto.length > 0, v); }
      }
    } else if (P.fase === 'umilia') { umilia(P, in0, in1); if (P.fase === 'fine' && !P.um) P.vinti[P.vincitore]++;
    } else if (P.fase === 'fine') {
      if (P.vincitore >= 0) { const W = P.f[P.vincitore]; if (P.tf > 0.9 && (W.st === 'fermo')) { vai(W, 'vince'); W.versione = P.vinti[P.vincitore] >= 2 ? 1 : 0; P.ev.push({ e: 'vince', i: W.i }); P.finePosa = P.tf + (W.id === 'genos' && !W.versione ? 6.2 : W.base.vittoria || 4.6) + 0.3; } /* Genos: bruciato nel primo round vinto, potenziato in quello che chiude la partita */ }
      if (P.tf > Math.max(3.6, P.finePosa || 0) || P.salta) { P.salta = false;
        if (P.vinti[0] >= 2 || P.vinti[1] >= 2) { if (P.fase !== 'finita') { P.fase = 'finita'; P.ev.push({ e: 'finita', v: P.vinti[0] >= 2 ? 0 : 1 }); } }
        else { P.round++; inizia(P); }
      }
    }
  }
  return { allena: allena, prezzo: prezzo, costo: costo, mangia: mangia, pestabile: pestabile, crea: crea, passo: passo, DT: DT, MURO: MURO, BATTITO: BATTITO, battuta: battuta, stat: stat, sottoMeta: sottoMeta, inPatria: inPatria, RAGGIO: T.raggioPatria, colpiMax: colpiMax, NIENTE: NIENTE, FESTA: FESTA };
})();
