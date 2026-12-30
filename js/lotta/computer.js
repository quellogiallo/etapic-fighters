// ===== Il computer. "bravura" 0 facile, 1 normale, 2 difficile =====
SB.cervello = function (bravura, caso, gusti) {
  const B = [{ perf: 0.04, mosse: 0.25, pensa: 0.42, para: 0.18, evita: 0.2, insiste: 0.45, fretta: 0.45 }, { perf: 0.14, mosse: 0.6, pensa: 0.26, para: 0.4, evita: 0.45, insiste: 0.75, fretta: 0.72 }, { perf: 0.32, mosse: 0.85, pensa: 0.15, para: 0.62, evita: 0.7, insiste: 0.95, fretta: 0.95 }][bravura]; let tarato = bravura !== 2;
  let g = gusti || null;
  let quando = 0, piano = 'avvicina', fine = 0, vistoUlti = false, saltaA = 0, combo = 0, round = 0, ricetta = '', goffo = true, scatto = 0, battuta = -1, vista = null, attento = false, vFesta = null, vLac = null, siFesta = false, siLac = false, vForm = null, siForm = false, scatto2 = 0.15; let vCioc = -1, siCioc = 1, saltaC = 99, doppio = 0, doppiaV = 1, vEve = null, siEve = false, scattoE = 0, fugaE = 1;
  return function (P, i) {
    const F = P.f[i], O = P.f[1 - i]; if (!tarato) { tarato = true; const k = F.base.duro || 1; ['perf', 'para', 'evita', 'insiste', 'fretta'].forEach(function (q) { B[q] = Math.min(0.97, B[q] * k); }); B.pensa /= k; }      // a Difficile chi per natura e' piu' forte gioca un filo meno preciso, e viceversa
    if (!g) g = { pugni: F.base.ama[0], parole: F.base.ama[1], calci: F.base.ama[2] || 1 };
    const I = Object.assign({}, SB.motore.NIENTE), d = Math.abs(F.x - O.x), t = P.t, C = F.base;
    if (P.round !== round) { round = P.round; quando = fine = combo = 0; piano = 'avvicina'; vistoUlti = false; saltaA = Infinity; }   // a ogni round il tempo riparte da zero: anche il computer
    if (P.fase === 'umilia' && P.vincitore === i && !P.um && P.tf > 0.8 && P.tf < 0.8 + 1 / 60 && caso() < [0.45, 0.7, 0.9][bravura]) { if (SB.UMILIAZIONI[F.id + '2'] && caso() < 0.5) I.spec = true; else I.ulti = true; }      // anche il computer ha il suo orgoglio
    if (P.fase !== 'lotta') return I;
    // le mosse grosse: le vede arrivare e prova a parare o saltare
    const co = O.copia || O.id;
    if (O.st === 'ulti' && O.id === 'etapo') {      // la colonna di luce: l'unica e' togliersi da li' sotto
      if (O.n === 0) { vistoUlti = false; return I; }
      if (O.n === 1) { if (!vistoUlti) { vistoUlti = true; saltaA = caso() < B.evita + 0.25 ? t + 0.18 + caso() * 0.4 : Infinity; fine = F.x >= O.punto ? 1 : -1; if (Math.abs(O.punto + fine * 1.35) > SB.motore.MURO) fine = -fine; } if (t > saltaA && Math.abs(F.x - O.punto) < SB.TEMPI.raggioZebb + 0.2) I[(fine > 0) === (F.confuso <= 0) ? 'dx' : 'sx'] = true; return I; }
      vistoUlti = false; return I; }
    const grossa = (O.st === 'ulti' && !O.base.calma) || (O.st === 'avanti' && co === 'etapo' && O.t > 0.2 && O.t < 0.9 && d < 3) || (O.st === 'avanti' && O.id === 'ricky' && O.t > 0.3 && O.n === 0) || (O.st === 'avanti' && O.id === 'emma' && O.t > 0.1 && O.n === 0) || (O.st === 'avanti' && (co === 'arbi' || co === 'patryk' || co === 'kevin' || co === 'mubarak') && O.t > 0.12 && O.n === 0) || (O.st === 'speciale' && co === 'herzeg' && O.n === 0) || (O.st === 'speciale' && co === 'mubarak' && O.n === 0 && O.t > 0.3 && d < 4.4) || (O.st === 'speciale' && co === 'victor' && O.n === 0 && O.t > 0.3) || P.onde.some(function (o) { return o.da !== i && !o.finita; }) || P.bombe.some(function (b) { return b.da !== i; }) || P.palle.some(function (b) { return b.da !== i; }) || (co === 'johan' && O.st === 'speciale' && O.t > 0.85 && O.t < 1.75) || (co === 'peter' && O.t > 0.2 && (O.st === 'speciale' && O.t > SB.LOTTATORI.peter.mira - 0.3 && O.t < SB.LOTTATORI.peter.mira + 1.2 || O.st === 'avanti' && O.t < 1.2 && d < 2.5));
    if (grossa) { if (!vistoUlti) { vistoUlti = true; saltaA = caso() < B.evita ? t + 0.15 + caso() * 0.45 : Infinity; } if (t > saltaA) { I.para = true; return I; } if (saltaA < Infinity) return I; } else vistoUlti = false;
    // i cioccolatini di Victor: ogni tanto li rifiuta, e se lo vede offeso prova a saltare via
    if (O.st === 'avanti' && O.id === 'victor') { if (vCioc !== O.spec && O.t < 0.4) { vCioc = O.spec; siCioc = caso(); saltaC = caso() < B.evita + 0.1 ? 0.42 + caso() * 0.2 : 99; } if (O.n === 0 && O.t > 0.4 && siCioc < 0.45) { I.para = true; return I; } if (O.n === 1 && O.t - O.fuga > saltaC && F.st === 'fermo') { I.su = true; I[F.lato > 0 ? 'sx' : 'dx'] = true; return I; } if (O.n === 1 && saltaC < 9) return I; } else vCioc = -1;
    // i pacchi si schivano saltando al momento giusto, le lacrime si parano
    const pk = P.pacchi.filter(function (b) { return b.da !== i && !b.g.preso; }).sort(function (a, b) { return Math.abs(a.x - F.x) - Math.abs(b.x - F.x); })[0];
    if (pk) { if (vFesta !== pk.g) { vFesta = pk.g; siFesta = caso() < B.evita + 0.15; scatto = 0.18 + caso() * 0.26; } if (siFesta && F.st === 'fermo') { if (pk.T - pk.t < scatto) I.su = true; return I; } }
    const ar = P.evento && !P.evento.presi[i] ? P.evento : null;      // l'arena interviene: ci si sposta, o si salta
    if (ar && (ar.tipo === 'cade' ? ar.t < ar.T && Math.abs(F.x - ar.x) < ar.r + 0.12 : ar.t > ar.T && (F.x - ar.x) * ar.v > 0)) { if (vEve !== ar) { vEve = ar; siEve = caso() < B.evita + 0.15; scattoE = ar.tipo === 'cade' ? 0.35 + caso() * 0.5 : 0.16 + caso() * 0.2; fugaE = Math.abs(ar.x) > SB.motore.MURO - 1.2 ? (ar.x > 0 ? -1 : 1) : F.x >= ar.x ? 1 : -1; } if (siEve && F.st === 'fermo') { if (ar.tipo === 'cade') { if (ar.t > scattoE) { I[(fugaE > 0) === (F.confuso <= 0) ? 'dx' : 'sx'] = true; return I; } } else if ((F.x - ar.x) / ar.v < scattoE) { I.su = true; return I; } } }
    const lc = P.lacrime.filter(function (l) { return l.da !== i && !l.passata && Math.abs(l.x - F.x) < 1.7; })[0];
    if (lc) { if (vLac !== lc) { if (!vLac || caso() < 0.3) siLac = caso() < B.evita; vLac = lc; } if (siLac && F.st === 'fermo') { I.para = true; return I; } }
    const fo = P.formiche.filter(function (a) { return a.da !== i && a.st === 'corre' && (F.x - a.x) * a.lato > -0.1; })[0];
    if (fo) { if (vForm !== fo) { vForm = fo; siForm = caso() < B.evita + 0.12; scatto2 = 0.1 + caso() * 0.12; } if (siForm && F.st === 'fermo') { if (((F.x - fo.x) * fo.lato - 0.12) / Math.abs(fo.v) < scatto2) I.su = true; return I; } }
    I.goffo = goffo;
    // le combo che finiscono col calcio, e l'attacco in salto
    if (F.st === 'colpo' && F.t > 0.1 && ((ricetta === 'stordisce' && F.n === 0) || (ricetta === 'vola' && F.n === 1))) { I.calcio = true; return I; }
    if (F.st === 'calcio' && F.fin === 'medio') { if (F.t > 0.1) I.colpo = true; return I; }
    if (F.st === 'avanti' && F.id === 'cappels') { const q = SB.motore.battuta(P), b = Math.round(q); if (b !== battuta && Math.abs(q - b) < 0.09) { battuta = b; if (caso() < B.insiste * 0.7) I.colpo = true; } return I; }
    if (F.st === 'salto') { if (piano === 'vola' && F.vy < scatto) { I.colpo = true; piano = 'aspetta'; } return I; }
    if (F.st === 'colpo') { if (F.t > 0.1 && !F.coda && combo > 0) { combo--; I.colpo = true; } return I; }
    if (F.st !== 'fermo') return I;
    const addosso = P.lego.filter(function (m) { return !F.base.vola && m.da !== i && Math.abs(m.x - F.x) < SB.TEMPI.legoR + 0.08; })[0];      // glieli hanno tirati sotto i piedi: para e poi salta via
    if (addosso) { if (addosso !== vista) { vista = addosso; attento = caso() < B.evita + 0.15; } if (attento) { if (addosso.t < 0.5) I.para = true; else { I.su = true; I[F.lato > 0 ? (caso() < 0.5 ? 'dx' : 'sx') : (caso() < 0.5 ? 'sx' : 'dx')] = true; } return I; } }
    const davanti = P.lego.filter(function (m) { return !F.base.vola && m.da !== i && Math.abs(m.x - F.x) < 1.35 && (m.x - F.x) * F.lato > 0.5; })[0];
    if (davanti && davanti !== vista) { vista = davanti; attento = caso() < B.evita + 0.2; }
    if (davanti && attento && (piano === 'attacca' || piano === 'calcio' || piano === 'spazzata')) { I.su = true; I[F.lato > 0 ? 'dx' : 'sx'] = true; piano = 'vola'; scatto = -1 + caso() * 2; return I; }
    if (O.st === 'ambra' || O.st === 'preso' && O.formiche > 0) { if (F.cdColpo <= 0) piano = 'attacca'; else if (F.cdCalcio <= 0) piano = 'calcio'; else if (piano !== 'aspetta') piano = 'aspetta'; quando = t + 0.05; }
    else if (t > quando) {
      quando = t + B.pensa * (0.7 + caso() * 0.6);
      const minaccia = O.st === 'colpo' && d < O.base.portata + 0.5;
      const r = caso();
      if (SB.motore.pestabile(O) && F.fiacco <= 0 && O.t < 0.95 && d < 2.1 && caso() < 0.3 + 0.6 * B.fretta) piano = F.cdCalcio <= 0 && caso() < 0.4 ? 'calcio' : 'attacca';      // e' a terra: gli va addosso
      else if (SB.motore.mangia(O) && O.t < (O.id === 'kiai' ? 1.05 : O.id === 'victor' ? 1.6 : 1.4) && F.cdCalcio <= 0 && caso() < 0.35 + 0.6 * B.fretta) piano = d < 1.4 ? 'calcio' : 'avvicina';
      else if (O.basso && d < 1.6 && caso() < 0.35 + 0.6 * B.fretta) piano = F.cdCalcio <= 0 ? (caso() < 0.3 ? 'spazzata' : 'calcio') : 'aspetta';
      else if ((minaccia || (O.st === 'tiro' && O.t < 0.2)) && caso() < B.para * 0.4) { piano = 'giu'; fine = t + 0.3 + caso() * 0.3; }
      else if (minaccia && caso() < B.para) { piano = 'para'; goffo = caso() > B.perf; fine = t + 0.35 + caso() * 0.3; }
      else if (F.ulti && SB.motore.sottoMeta(F) && (!F.base.calma || d > (F.id === 'cappels' ? 1.5 : 2)) && r < 0.35 * B.fretta) piano = 'ulti';
      else if (F.spec >= SB.motore.prezzo(F) && F.righe < 3 && caso() < 0.3 * B.fretta && (F.fiacco > 0 ? false : F.id === 'etapo' ? d < 2.9 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && O.st !== 'volato' && !(O.st === 'fermo' && O.para) && caso() < 0.17 : F.id === 'kevin' ? d < 2.7 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && !(O.st === 'fermo' && O.para) && caso() < 0.6 : F.id === 'victor' ? (d > 1.9 || O.st === 'colpito') && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'volato' && F.dolce <= 0 && caso() < 0.35 : F.id === 'mubarak' ? d < 2.4 && (F.vita < F.base.vita * 0.85 || d < 1.6) && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && O.st !== 'volato' && !(O.st === 'fermo' && O.para) && caso() < 0.4 : F.id === 'von' ? (d > 2 || O.st === 'terra') && caso() < 0.35 : F.id === 'peter' ? d < 1.95 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && caso() < 0.2 : F.id === 'kiai' ? caso() < 0.22 && d > 1.2 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' : F.id === 'lorenza' ? d > 1.3 && O.st !== 'terra' && O.st !== 'volato' && O.st !== 'salto' : F.id === 'genos' ? d > 0.9 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && O.st !== 'preso' && O.st !== 'ambra' && !(O.st === 'fermo' && O.para) && caso() < 0.22 : F.id === 'herzeg' ? !F.asta && d < 2.6 : F.id === 'patryk' ? F.shot < 3 && (d > 1.7 || O.st === 'terra') : F.id === 'emma' || F.id === 'arbi' ? O.st !== 'terra' && O.st !== 'salto' && !(O.st === 'fermo' && O.para) : F.id === 'ricky' ? d > 0.9 && O.st !== 'terra' && !(O.st === 'fermo' && O.para) : F.id === 'johan' ? caso() < 0.2 && (O.base.vola ? d < 2.3 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && !(O.st === 'fermo' && O.para) : d > 1.2 && O.st !== 'terra' && !P.lego.some(function (m) { return m.da === i; })) : d < 1.75 && !(O.st === 'fermo' && O.para))) piano = 'avanti';
      else if (F.spec >= 1 && F.id === 'patryk') { if (r < 0.75 && d < 3.2 && O.inv <= 0 && ['terra', 'rialza', 'salto', 'volato', 'ambra'].indexOf(O.st) < 0 && !(O.st === 'fermo' && O.para)) piano = 'spec'; }
      else if (F.spec >= SB.motore.costo(F) && F.shot < 3 && r < 0.6 && !(F.id === 'arbi' && O.rabbia > 0) && !((F.id === 'ricky' || F.id === 'emma' || F.id === 'kevin') && F.buff.t > 0) && (F.id !== 'herzeg' || d < 2.1) && (F.id !== 'von' || (O.st !== 'terra' && O.st !== 'rialza' && O.inv <= 0)) && ((F.id !== 'lorenza' && F.id !== 'kiai' && F.id !== 'peter' && F.id !== 'johan') || (O.st !== 'terra' && O.st !== 'volato')) && (F.id === 'lorenza' || F.id === 'kiai' && d > 1.5 || F.id === 'johan' && d > 1.1 || (F.id === 'mubarak' || F.id === 'victor') && d < 3.4 && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && O.st !== 'volato' && !(O.st === 'fermo' && O.para) || F.id === 'herzeg' || F.id === 'genos' && O.st !== 'terra' && O.st !== 'rialza' && O.st !== 'salto' && O.st !== 'ambra' && O.st !== 'volato' || F.id === 'von' || F.id !== 'mubarak' && F.id !== 'victor' && d > 1.7)) piano = 'spec';
      else if (O.st === 'fermo' && O.para && d < 1.5 && F.cdCalcio <= 0 && caso() < B.fretta) piano = 'calcio';
      else if ((O.st === 'parola' || (O.st === 'calcio' && O.t < 0.15)) && d < 2.2) piano = 'attacca';
      else {
        const w1 = g.pugni * (d < C.portata + 1.2 ? 1.25 : 0.75), w2 = g.parole * (F.cdParola > 0 || O.spec < 0.3 ? 0 : (d > 1.9 ? 0.75 : 0.05) * (0.5 + O.spec)), w5 = g.calci * (F.cdCalcio > 0 ? 0 : d < 1.7 ? 0.34 + 0.022 * C.des : 0.12), w3 = C.tiro && F.cdTiro <= 0 && d > C.portata + 0.9 ? g.pugni * 0.8 : 0, w4 = 0.25 + (1 - B.fretta) * 1.1, w6 = B.mosse * g.calci * (d > 1.1 && d < 3.2 ? 0.2 : 0);
        let q = caso() * (w1 + w2 + w3 + w4 + w5 + w6);
        piano = (q -= w1) < 0 ? 'attacca' : (q -= w2) < 0 ? 'parola' : (q -= w3) < 0 ? 'tiro' : (q -= w5) < 0 ? (caso() < 0.35 * B.mosse ? 'spazzata' : 'calcio') : (q -= w6) < 0 ? 'vola' : caso() < 0.5 && d < 2.5 ? 'indietro' : 'aspetta';
      }
    }
    if (F.id === 'arbi' && piano === 'aspetta' && d < 1.7 && F.cdColpo > 0.1 && O.st !== 'preso') { I[F.lato > 0 ? 'sx' : 'dx'] = true; }
    if (F.fiacco > 0) piano = d < 3 ? 'indietro' : 'aspetta';      // intontito: puo' solo arretrare
    const av = F.lato > 0 ? 'dx' : 'sx', ind = F.lato > 0 ? 'sx' : 'dx';
    if (doppio > 0) { doppio--; if (F.st === 'fermo' && F.confuso <= 0) { if (doppio < 3 || doppio > 6) I[doppiaV > 0 ? 'dx' : 'sx'] = true; return I; } }      // anche il computer scatta: tocca, lascia, ritocca
    else if (F.st === 'fermo' && F.cdGuizzo <= 0 && F.fiacco <= 0 && bravura > 0 && caso() < 0.011 * B.mosse && (d > 2.5 && (piano === 'attacca' || piano === 'avvicina' || piano === 'calcio') || d < 1.5 && piano === 'indietro')) { doppio = 10; doppiaV = (piano === 'indietro' ? -1 : 1) * F.lato; }
    if (piano === 'para') { if (t < fine) I.para = true; else piano = 'attacca'; }
    else if (piano === 'giu') { if (t < fine) { I.basso = true; if (O.st === 'colpito' || (O.st === 'fermo' && O.cdColpo > 0.1 && d < 1.25)) piano = F.cdCalcio <= 0 && caso() < 0.5 ? 'spazzata' : 'attacca'; } else piano = 'attacca'; }
    else if (piano === 'attacca') { if (d > C.portata + 0.28) I[av] = true; else if (F.cdColpo <= 0) { I.colpo = true; combo = 0; { const k = caso(); ricetta = k < 0.24 * B.mosse ? 'vola' : k < 0.44 * B.mosse ? 'stordisce' : ''; } while (combo < 5 && caso() < B.insiste) combo++; piano = 'aspetta'; } }
    else if (piano === 'calcio') { if (d > 1.25) I[av] = true; else { I.calcio = true; piano = 'aspetta'; } }
    else if (piano === 'spazzata') { if (d > 1.2) I[av] = true; else { I[ind] = true; I.calcio = true; piano = 'aspetta'; } }
    else if (piano === 'vola') { I.su = true; I[av] = d > 1.3; scatto = 1.5 + caso() * 2; }
    else if (piano === 'parola') { I.parola = true; piano = 'aspetta'; }
    else if (piano === 'tiro') { I.colpo = true; piano = 'aspetta'; }
    else if (piano === 'avanti') { I.mossa = true; piano = 'aspetta'; }
    else if (piano === 'spec') { I.spec = true; piano = 'aspetta'; }
    else if (piano === 'ulti') { I.ulti = true; piano = 'aspetta'; }
    else if (piano === 'indietro') I[ind] = true;
    return I;
  };
};
