// ===== GIOCO: menu, comandi (dita e tastiera), barre e ciclo della partita =====
// Tiene insieme gli altri file: motore (regole), vista (disegno), suoni, rete. Le sezioni, in ordine ("// ------"):
//   frasi e costumi, schermate, scorte, torneo, online, comandi, barre e scritte, misure e ciclo, monete e shop,
//   arena che interviene, allenamento, replay, pulsanti e menu.
// Una partita: comincia() prepara tutto dietro a "Entrano in...", entra() la fa partire, ciclo() la porta avanti a ogni
// fotogramma, fine() mostra il risultato. mostra('nome') cambia schermata (le <section data-nome="..."> di index.html).
(function () {
  const $ = function (s) { return document.querySelector(s); }, M = SB.motore, L = SB.LOTTATORI, IDS = Object.keys(L);
  const ARENE = [['Cittadella', 'Di notte, con la nebbia che sale'], ['Piazzetta della Lega', 'Tramonto, luminarie e piccioni'], ['Piazza della Libertà', 'Il mercato sotto l\'orologio'], ['Campagne di Borakë', 'Albania, tra pagliai, bunker e galline'], ['La Cantina Studios', 'Il cancello, le casse e la luce REC'], ['Di Noi Tre', 'Il pub: birra alla spina, neon e tifosi'], ['Cielo etapico', 'Sopra le nuvole, con Alessandria laggiù'], ['Alessandria in ombra', 'Sotto l\'eclissi, con la città a testa in giù']];
  // Le frasi. "da registrare" = manca ancora la voce o il testo vero
  const FRASI = {
    genos: { parola: [{ testo: 'Ma sei Paola!', voce: 'parola2', ms: 1400 }], ulti: 'TUTTOGIALLO', vince: '' },
    herzeg: { parola: [{ testo: 'GUERRA! GUERRA! GUERRA! VOGLIO SOLO GUERRA!', voce: 'parola1', ms: 3200 }, { testo: '!!!', voce: 'parola2', ms: 1400 }, { testo: '!!!', voce: 'parola3', ms: 1000 }], ulti: 'La macchina speciale', speciale: 'Hai assaggiato la specialità balcanica.', vince: '' },
    johan: { parola: ['!!!', { testo: 'Osama Bin Laden Oh', voce: 'parola1', ms: 2800 }, { testo: 'Fammi parlare, Stai zitto!', voce: 'parola2', ms: 1700 }, { testo: '**lingua arcaica**', voce: 'parola3', ms: 4700 }], ulti: 'Etapitron 3000 ci libererà da tutti gli infedeli!', vince: 'È stato più facile smontare te che un Lego, collega.' },
    patryk: { parola: [{ testo: 'Brutto coglione!', voce: 'parola1', ms: 1700 }], cicchetto: 'Dobra wódka, o kurwa!', shot2: 'Mi sembra molto esagerato, sinceramente', ulti: 'UAHUUUU', vince: 'Ja pierdolę!' },
    lorenza: { parola: ['Sei basso per essere alto'], speciale: 'Sorpresaaa!', ulti: 'Urli ripetuti', vince: '' },
    peter: { parola: [{ testo: '!!!', voce: 'parola1', ms: 2050 }, { testo: '!!!', voce: 'parola2', ms: 3100 }, { testo: '!!!', voce: 'parola3', ms: 5100 }], kalash: 'Te lo giuro che se vieni a casa mia te lo giuro che ti sparo col kalashnikov', vince: 'Ti ho bucato, non venire più a Borakë fratello' },
    kevin: { parola: [{ testo: '!!!', voce: 'parola1', ms: 1300 }], ulti: 'Tempesta di rame', vince: '' },
    victor: { parola: ['(frase di Victor, da registrare)'], offeso: 'Ah, non ti piacciono?!', soldi: 'Frate ce li hai mille euro?', ulti: 'Jackpot', vince: '' },
    mubarak: { parola: ['(frase di Mubarak, da registrare)'], ulti: 'Tramando nelle ombre', vince: '' },
    etapo: { parola: ['(frase di Etapo, da registrare)'], ulti: 'La Rivelazione del Gran Zebb', vince: '' },
    kiai: { parola: [{ testo: 'Si vede che non ti hanno amato i tuoi genitori.', voce: 'parola1', ms: 2300 }], palle: 'Beccati le mie palle! Non sono quelle che tengo in mezzo alle mutande.', ulti: 'È qua la festa!', vince: 'Un altro che ho fatto pisciare nelle mutande!' },
    von: { parola: ['(frase di Von, da registrare)'], ulti: 'Bibbia Etapica', vince: '' },
    arbi: { parola: [{ testo: 'Arbi Arbi!', voce: 'scelta', ms: 2000 }], spiego: 'Adesso ti spiego', ulti: 'Il potere della bike life', vince: 'Arbi Arbi!' },
    emma: { parola: [{ testo: 'Coglioncello, sveglia!', voce: 'parola1', ms: 2700 }], ulti: 'Manicure completa', vince: '' },
    ricky: { parola: ['(frase di Ricky, da registrare)'], cugino: 'Chiamo ammio cuggino!', speciale: 'Attacco sburrante!', ulti: 'Pronto per il capolavoro!', vince: '(frase di Ricky, da registrare)' },
    cappels: { parola: [{ testo: 'Mamma mia, quanto sei leso', voce: 'parola1', ms: 3100 }], specialeInizio: 'Testa calda che mi gira', ulti: '*morde il panino*', vince: 'E come sempre vince Cappels' }
  };
  let P = null, modo = 1, bravura = 1, scelta = ['genos', 'herzeg'], turno = 0, arena = 0, stato = 'menu', cervello = null, ferma = false, ultimo = 0, resto = 0, blocco = 0, rallenta = 0, dpr = 1;
  const presi = [new Set(), new Set()], premuti = [new Set(), new Set()];

  // i costumi: cambiano solo l'aspetto. Si comprano con le monete vinte giocando
  const COSTUMI = {
    herzeg: { k: 'capitano', nome: 'Capitan Bosnia', prezzo: 450, rara: 'Epica', testo: 'Corazza di cuoio blu e scudo coi gigli: lo porta sulla schiena e lo alza quando para.' },
    genos: { k: 'neon', nome: 'Timelord', prezzo: 450, rara: 'Epica', sotto: 'Lancetta gigante, orologio e formiche', testo: 'Giaccone giallo, tuta a placche coi profili dorati e, al posto dell\'ombrello, una lancetta gigante nera. L\'orologio non si tocca.' },
    etapo: { k: 'divina', nome: 'Luce Divina', prezzo: 600, rara: 'Leggendaria', testo: 'Armatura tutta d\'oro, coi raggi del sole incisi sul petto, e un alone di luce dietro i ricci.' },
    kevin: { k: 'rame', nome: 'Andrea Rame', prezzo: 600, rara: 'Leggendaria', testo: 'Una statua viva: cappellino, occhiali, faccia e scarpe, tutto di rame dalla testa ai piedi.' },
    cappels: { k: 'vellacci', nome: 'Vellacci', prezzo: 450, rara: 'Epica', sotto: 'Metrica, panino e arti marziali', testo: 'Il lato serio e cupo di Cappels: benda sull\'occhio, tuta tattica con lo stemma a V e guanti. Lascia a casa la canna e combatte con le arti marziali.' },
    patryk: { k: 'pantera', nome: 'White Panther', prezzo: 450, rara: 'Epica', testo: 'Armatura nera con lo stemma alato, niente cappello e niente bottiglia: solo pugni e calci. Più beve, più l\'armatura si illumina.' },
    peter: { k: 'cromo', nome: 'Chrome', prezzo: 450, rara: 'Epica', sotto: 'Arco, spada e mantello strappato', testo: 'Il ranger del bosco: capelli d\'argento, cicatrici, corazza di cuoio e mantello strappato. Da lontano tira con l\'arco, da vicino usa la spada.' },
    johan: { k: 'conte', nome: 'Il Conte', prezzo: 450, rara: 'Epica', testo: 'Principe della notte: cappotto di velluto nero ricamato d\'oro, panciotto rosso, rubino al collo e un mantello lungo foderato di rosso che si gonfia quando si muove.' }
  };
  let abito = ['', ''], RE = null, REG = null, AL = null;      // costumi in campo, replay in corso, registrazione della partita, allenamento
  const abitoBuono = function (id, k) { return COSTUMI[id] && COSTUMI[id].k === k ? k : ''; }, ritr = function (id, k) { return SB.ritratti[id + (k ? '-' + k : '')] || SB.ritratti[id]; };
  let io = 0, O = null, tasti = presi, colpi = premuti;      // io: quale lottatore comando. O: la partita online, se c'e'

  // ---------- schermate ----------
  function mostra(n) { if (RE && n !== 'replay') chiudiReplay(); document.querySelectorAll('.schermo').forEach(function (s) { s.hidden = s.dataset.nome !== n; }); document.body.dataset.stato = n; if (stato === 'fine' && n !== 'fine') SB.suoni.zitto(); stato = n;      // chi parla ancora sulla schermata finale smette quando la chiudi
    vetrina(n === 'lottatori' ? 'palco' : n === 'shop' ? 'espo' : false); SB.suoni.tema(['menu', 'come', 'shop', 'lottatori', 'arene', 'attesa', 'tabellone', 'finale', 'online', 'tornei', 'difficolta'].indexOf(n) >= 0); const p = document.querySelector('.schermo:not([hidden]) [data-fuoco]'); if (p) p.focus({ preventScroll: true }); }
  let bocca = false;
  let shotVisto = 0, urliVeri = false;
  // il colore di ognuno e' quello delle sue scarpe
  const COLORE = { genos: '#ffd21a', herzeg: '#3a6aff', johan: '#dfe6ff', cappels: '#ff3a34', ricky: '#4cc6ff', emma: '#ff2f92', arbi: '#9a5cff', patryk: '#3ad05c', von: '#e9e9ee', lorenza: '#ff6a4a', kiai: '#ff8a1e', peter: '#c3cbdb', kevin: '#e08a50', etapo: '#fff0cf', mubarak: '#a07cff', victor: '#ff4a5c' }; SB.coloreDi = COLORE;
  const VOCI = [['Velocità', 'vel'], ['Destrezza', 'des'], ['Forza', 'forza'], ['Intelletto', 'int'], ['Carisma', 'car'], ['Resistenza', 'res'], ['Mana', 'mana']];
  // i due tornei: ognuno ha il suo boss, la sua arena e la sua memoria. Battere un boss sblocca lui e il suo posto
  const TORNEI = { luce: { nome: 'Torneo Luce', boss: 'etapo', arena: 6, mem: 'torneo', camp: 'campioni', premio: 'Hai sbloccato Etapo e il Cielo etapico!', sfida: 'Ha creato tutto questo. Si lascia battere solo per umiltà.' }, ombre: { nome: 'Torneo Ombre', boss: 'mubarak', arena: 7, mem: 'torneo-ombre', camp: 'campioni-ombre', premio: 'Hai sbloccato Mubarak e Alessandria in ombra!', sfida: 'Ti stava aspettando al buio. Prepara un cendino.' } }, BOSSI = ['etapo', 'mubarak'];
  const sbloccato = function (b) { return !!SB.tuttoAperto || !!memoria.leggi(b); }, chiuso = function (id) { return BOSSI.indexOf(id) >= 0 && !sbloccato(id); }, liberi = function () { return IDS.filter(function (id) { return !chiuso(id); }); }, delBoss = function (id) { return id === 'mubarak' ? TORNEI.ombre : TORNEI.luce; };
  const LUCCHETTO = '<svg class="lucchetto" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M4.5 10.5h15v11h-15z" fill="currentColor"/><path d="M12 14.2v3.6" stroke="#140e20" stroke-width="2.4" stroke-linecap="round"/></svg>';
  let inVetrina = false;
  const mini = function (k) { return SB.mini ? SB.mini[k] : SB.ritratti[k].replace('ritratti/', 'ritratti/mini/'); };
  // ---------- scorte: le immagini della prossima schermata si scaricano prima, una alla volta, per non togliere rete a chi serve adesso ----------
  const scorta = {}; let fila = Promise.resolve();
  function scorte(lista, vale) {
    lista.forEach(function (u) { fila = fila.then(function () {
      if (scorta[u] || vale && !vale()) return; return new Promise(function (ok) { const i = scorta[u] = new Image(); i.onload = ok; i.onerror = function () { delete scorta[u]; ok(); }; i.src = u; });
    }); });
  }
  const sfondoDi = function (coda) { return ARENE.map(function (a, i) { return SB.immagini[i + coda]; }); };
  function lottatori() { SB.suoni.luogo(-1); SB.suoni.scarica(); scorte(sfondoDi('-accesa')); shotVisto = 0; abito = [indosso(scelta[0]), '']; [0, 1].forEach(function (i) { if (chiuso(scelta[i])) scelta[i] = liberi().filter(function (id) { return id !== scelta[1 - i]; })[0]; });
    const g = $('#griglia'); g.innerHTML = '';
    IDS.forEach(function (id) { const b = document.createElement('button'); b.className = 'carta'; b.dataset.id = id; b.setAttribute('aria-label', L[id].nome); b.style.setProperty('--c', COLORE[id]); b.innerHTML = '<img alt="" src="' + mini(id) + '">'; b.onclick = function () { scegli(id); };
      if (chiuso(id)) { b.classList.add('chiusa'); b.setAttribute('aria-label', L[id].nome + ', bloccato'); b.innerHTML += LUCCHETTO; } g.appendChild(b); });
    $('#stats').innerHTML = VOCI.map(function (v) { return '<div data-k="' + v[1] + '"><dt>' + v[0] + '</dt><span></span><dd><i></i><u></u></dd></div>'; }).join('');
    scheda();
  }
  function scegli(id) {
    const stesso = scelta[turno] === id; const beve = stesso && L[id].shot; SB.suoni.zitto(); if (beve || !(SB.suoni.voce(id, 'menu') || SB.suoni.voce(id, 'scelta'))) SB.suoni.fai('tasto');
    shotVisto = stesso && L[id].shot ? (shotVisto + 1) % 4 : 0; if (shotVisto) SB.suoni.fai('bicchiere'); if (shotVisto === 2 && !SB.suoni.voce(id, 'menu2', 0.9)) SB.suoni.voce(id, 'shot2', 0.9); if (scelta[turno] !== id) abito[turno] = turno ? '' : indosso(id); scelta[turno] = id; scheda(true);
  }
  function gira(v) { const L9 = IDS; scegli(L9[(L9.indexOf(scelta[turno]) + v + L9.length) % L9.length]); }
  function scheda(recita) {
    const id = scelta[turno], c = L[id], s = $('.schermo[data-nome=lottatori]'); s.style.setProperty('--c', COLORE[id]);
    document.querySelectorAll('.carta').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id); if (L[b.dataset.id].shot) b.querySelector('img').src = mini(b.dataset.id + (b.dataset.id === id && shotVisto ? shotVisto : '')); });
    $('#chi').textContent = modo === 5 ? 'Allenamento: scegli chi sei' : modo === 4 ? 'Online: scegli chi sei' : modo === 3 ? TORNEI[torneoQ].nome + ': scegli chi sei' : modo === 2 ? 'Giocatore ' + (turno + 1) + ', scegli chi sei' : turno === 0 ? 'Scegli chi sei' : 'Scegli l\'avversario';
    $('#nomeLott').textContent = c.nome; $('#sottoLott').textContent = c.shot ? ['Toccalo e beve uno shot', '1 shot su 3', '2 shot su 3', '3 shot su 3, al massimo'][shotVisto] : chiuso(id) ? 'Bloccato: vinci il ' + delBoss(id).nome + ' a Medio' : abito[turno] && COSTUMI[id].sotto || c.sotto; $('#vitaLott').textContent = c.vita;
    VOCI.forEach(function (v) { const d = $('#stats [data-k=' + v[1] + ']'), più = c.shot ? (c.shot[v[1]] || 0) * shotVisto : 0; d.querySelector('i').style.width = c[v[1]] * 5 + '%'; d.querySelector('u').style.width = più * 5 + '%'; d.querySelector('u').hidden = !più; const n = d.querySelector('span'); n.textContent = c[v[1]] + più; n.className = più ? 'su' : ''; });
    $('#mosseLott').innerHTML = '<b>Mossa</b><span>' + c.avanti + '</span><b>Speciale</b><span>' + c.speciale + '</span><b>Ultimate</b><span>' + c.ultimate + '</span>';
    const av = $('#avantiLott'), no9 = chiuso(id); av.classList.toggle('bloccato', no9); av.setAttribute('aria-disabled', no9); if (no9) av.innerHTML = LUCCHETTO + 'Battilo nel ' + delBoss(id).nome; else av.textContent = modo === 4 ? 'Sono pronto' : modo === 5 ? 'Al sacco' : modo === 3 ? 'Comincia' : turno === 0 ? 'Avanti' : 'Scegli l\'arena';
    { const q = COSTUMI[id], ha = q && comprato(id); $('#abitoLott').hidden = !ha; if (ha) { $('#abitoLott').querySelector('b').textContent = abito[turno] ? q.nome : 'Originale'; $('#abitoLott').className = 'vuoto' + (abito[turno] ? ' ' + q.rara.toLowerCase() : ''); $('#abitoLott').querySelector('span').textContent = abito[turno] ? q.rara : 'Toccalo per cambiare'; } }
    if (inVetrina === 'palco') mettiVetrina(recita);
  }
  // la tela del gioco si sposta sulla pedana del menu e poi torna nell'arena
  function mettiVetrina(recita) {
    const id = scelta[turno], ab = abito[turno], V9 = SB.vista.vetrina;
    V9.chiama(id, ab, function () { SB.vista.vesti(0, id, ab); V9.metti(id, COLORE[id], shotVisto, recita); });
    V9.allestisci(inFila(id));
  }
  const SENZA_TELA = ['menu', 'come', 'tornei', 'difficolta', 'online'];      // schermate dove la tela non si vede: li' si preparano i lottatori della vetrina
  // in che ordine preparare i lottatori: chi e' scelto e l'altro suo abito, i vicini di lista, gli altri; per ultimi quelli ancora bloccati
  function inFila(id) {
    const n = IDS.indexOf(id), giro = IDS.map(function (x, i) { return IDS[(n + (i % 2 ? (i + 1) / 2 : -i / 2) + IDS.length) % IDS.length]; }), L9 = [];
    giro.filter(function (x) { return !chiuso(x); }).concat(giro.filter(chiuso)).forEach(function (x) { L9.push([x, indosso(x)]); });
    if (COSTUMI[id] && comprato(id)) L9.splice(1, 0, [id, indosso(id) ? '' : COSTUMI[id].k]);
    return L9;
  }
  function vetrina(dove) {      // dove: 'palco' nella scelta, 'espo' nello shop, false altrove
    if (dove === inVetrina) return; const era = inVetrina; if (dove) { anticipo++; SB.suoni.richiudi(); } inVetrina = dove; const t = $('#tela');
    if (dove) { $('#' + dove).prepend(t); if (!era) SB.vista.vetrina.entra(); misura(); if (dove === 'espo') mettiEspo(true); else mettiVetrina(true); } else { $('#scena').prepend(t); SB.vista.vetrina.esci(); }
  }
  // chi ha comprato il costume lo cambia toccando il personaggio (o il pulsantino): originale, costume, originale...
  function cambiaAbito() { const id = scelta[turno], q = COSTUMI[id]; if (!q || !comprato(id) || chiuso(id)) return false; abito[turno] = abito[turno] ? '' : q.k; if (!turno) indossa(id, abito[0]); SB.suoni.zitto(); SB.suoni.fai('soffio'); SB.suoni.fai('tasto'); scheda(true); const p = $('#palco'); p.classList.remove('cambio'); void p.offsetWidth; p.classList.add('cambio'); return true; }
  function palco() {
    const p = $('#palco'); let da = null, x0 = 0, mosso = 0;
    p.addEventListener('pointerdown', function (e) { if (e.target.closest('#abitoLott')) return; da = e.pointerId; x0 = e.clientX; mosso = 0; try { p.setPointerCapture(da); } catch (x) {} });
    p.addEventListener('pointermove', function (e) { if (e.pointerId !== da) return; const d = e.clientX - x0; x0 = e.clientX; mosso += Math.abs(d); if (mosso > 6) { SB.vista.vetrina.trattieni(true); SB.vista.vetrina.trascina(d * 0.013); } });
    const su = function (e) { if (e.pointerId !== da) return; da = null; SB.vista.vetrina.trattieni(false); if (e.type === 'pointerup' && mosso <= 6 && (L[scelta[turno]].shot || !cambiaAbito())) scegli(scelta[turno]); }; p.addEventListener('pointerup', su); p.addEventListener('pointercancel', su);
    addEventListener('keydown', function (e) { if (stato !== 'lottatori') return; if (e.code === 'ArrowLeft') gira(-1); else if (e.code === 'ArrowRight') gira(1); });
  }
  // appena si sa chi combatte si comincia a preparare la partita, mentre il giocatore guarda ancora le arene o il tabellone
  let anticipo = 0;
  function anticipa(chi, che, dove) { const n = ++anticipo; setTimeout(function () { if (n !== anticipo) return; vestiti(chi, che); SB.vista.pronta(chi[0], chi[1]); if (dove >= 0) SB.vista.sfondi(dove); }, 250); }
  function arene() { anticipa(scelta.slice(), abito.slice()); $('#bravure').hidden = modo === 4; mostraEventi(); SB.suoni.luogo(-1); SB.suoni.preparaVoci(scelta); SB.suoni.apri().then(function () { scorte(sfondoDi(''), function () { return stato === 'arene'; }); }); const g = $('#arene'); g.innerHTML = ''; ARENE.forEach(function (a, i) { const b = document.createElement('button'), Q = i === 6 ? TORNEI.luce : i === 7 ? TORNEI.ombre : null, no9 = Q && !sbloccato(Q.boss); b.className = 'luogo' + (no9 ? ' chiusa' : ''); b.innerHTML = '<img alt="" src="' + SB.immagini[i + '-accesa'] + '">' + (no9 ? LUCCHETTO : '') + '<span><b>' + a[0] + '</b>' + (no9 ? 'Vinci il ' + Q.nome + ' a Medio o Difficile' : a[1]) + '</span>'; if (no9) b.setAttribute('aria-disabled', 'true'); b.onclick = function () { if (no9) { SB.suoni.fai('parata'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; } arena = i; if (modo === 4) lancia(); else comincia(); }; g.appendChild(b); }); }

  // ---------- torneo: cinque avversari a caso, sempre piu' bravi, e un boss. Il progresso resta salvato ----------
  let torneoQ = 'luce';      // se il torneo lo fa proprio il suo boss, in finale trova un lottatore a caso potenziato
  const FINALI = {
    mubarak: 'Vince la coppa al buio. Chiede a tutto il pubblico se qualcuno ha da accendere.',
    genos: 'Il municipio cambia tutti gli orologi: adesso segnano solo le giallo e mezza.',
    herzeg: 'Pianta la bandiera sul podio. Nessuno ha il coraggio di chiedergli di spostarla.',
    johan: 'Con il premio costruisce l\'Etapitron 4000. Il 3000 non l\'ha presa bene.',
    cappels: 'Dedica la vittoria al panino. Il panino non ha rilasciato dichiarazioni.',
    ricky: 'Dipinge il quadro della vittoria. Suo cuggino dice che lui l\'avrebbe fatto più giallo.',
    emma: 'Alza la coppa con due dita. Lo smalto non era ancora asciutto.',
    arbi: 'Prova a spiegare come ha vinto. Sta ancora spiegando.',
    patryk: 'Usa la coppa come bicchiere. Era prevedibile.',
    peter: 'Mette la coppa nel borsello. Ci sta. Nessuno capisce come.',
    kevin: 'Pesa la coppa con una mano. Non è rame. La rimette a posto.',
    kiai: 'Festeggia lanciando la coppa in aria con altre due. Una gli cade in testa.',
    von: 'Guarda il pubblico col telescopio, annuisce e torna in bianco e nero.',
    victor: 'Punta tutto il premio sul rosso. Esce nero. Chiede mille euro al pubblico.',
    lorenza: 'Organizza una festa per la vittoria. A sorpresa. Evacuata la piazza.',
    etapo: 'Ha vinto il torneo che ha creato lui, nell\'universo che ha creato lui. Dice che è stato difficile.'
  };
  let T = null; const memoria = { leggi: function (k) { try { return JSON.parse(localStorage.getItem('uef.' + k)); } catch (e) { return null; } }, scrivi: function (k, v) { try { if (v) localStorage.setItem('uef.' + k, JSON.stringify(v)); else localStorage.removeItem('uef.' + k); } catch (e) {} } };
  const mescola = function (L2) { for (let i = L2.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), q = L2[i]; L2[i] = L2[j]; L2[j] = q; } return L2; };
  // tre difficolta', tre medaglie. Il boss si sblocca solo da Medio in su: Facile da' monete e la medaglia di rame
  const GRADI = [{ nome: 'Facile', med: 'Medaglia di rame', k: 'rame', cpu: [0, 0, 0, 0, 1, 1], boss: 0, vinta: 35, finale: 100, persa: 5 },
    { nome: 'Medio', med: 'Medaglia d\'oro', k: 'oro', cpu: [0, 1, 1, 2, 2, 2], boss: 1, vinta: 60, finale: 250, persa: 10 },
    { nome: 'Difficile', med: 'Medaglia di cristallo', k: 'cristallo', cpu: [2, 2, 2, 2, 2, 2], boss: 2, vinta: 100, finale: 500, persa: 15 }]; let gradoQ = 1;
  const grado = function () { return GRADI[T && T.diff !== undefined ? T.diff : 1]; };
  function medaglie(k) { const m = memoria.leggi('medaglie') || {}, q = m[k] || {}; if (memoria.leggi(TORNEI[k].boss) && !q[1] && !q[2]) q[1] = 1; return q; }      // chi aveva gia' battuto il boss ha la medaglia d'oro
  let medN = 0; function medaglia(i, no) { const c = [['#ffc79a', '#c8763c', '#7a3d18', '#c2502e'], ['#fff2b0', '#f0b52e', '#94600c', '#2f55c8'], ['#ffffff', '#9fe6ff', '#4a7fd8', '#8a4be0']][i], n = 'md' + (++medN), st = []; for (let j = 0; j < 16; j++) { const a = j / 16 * 6.2832, r = j % 2 ? 9 : 19; st.push((50 + Math.sin(a) * r).toFixed(1) + ',' + (72 - Math.cos(a) * r).toFixed(1)); }
    const corpo = i < 2 ? '<circle cx="50" cy="72" r="33" fill="url(#' + n + ')" stroke="' + c[2] + '" stroke-width="3"/><circle cx="50" cy="72" r="25.5" fill="none" stroke="' + c[2] + '" stroke-width="2" opacity=".65"/><path d="M27 58A27 27 0 0 1 58 46" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/><polygon points="' + st.join(' ') + '" fill="' + c[0] + '" stroke="' + c[2] + '" stroke-width="1.6"/>'
      : '<polygon points="50,36 79,53 79,89 50,107 21,89 21,53" fill="url(#' + n + ')" stroke="#e8fbff" stroke-width="2.6"/><polygon points="50,50 67,60 67,82 50,92 33,82 33,60" fill="#fff" opacity=".42"/><path d="M50 36V50M79 53L67 60M79 89L67 82M50 107V92M21 89L33 82M21 53L33 60" stroke="#fff" stroke-width="1.6" opacity=".8"/><polygon points="50,50 33,60 33,82" fill="#fff" opacity=".55"/><polygon points="67,60 67,82 50,92" fill="#3f6fd0" opacity=".35"/>';
    return '<svg class="med ' + GRADI[i].k + (no ? ' no' : '') + '" viewBox="10 0 80 112" role="img" aria-label="' + GRADI[i].med + (no ? ', da vincere' : '') + '"><defs><linearGradient id="' + n + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs><path d="M26 2H44L56 40H42Z" fill="' + c[3] + '"/><path d="M74 2H56L44 40H58Z" fill="' + c[3] + '" style="filter:brightness(.72)"/>' + corpo + '</svg>'; }
  function difficolta() { const Q = TORNEI[torneoQ], m = medaglie(torneoQ), g = $('#gradi'); $('.schermo[data-nome=difficolta]').dataset.torneo = torneoQ; $('#difNome').textContent = Q.nome; g.innerHTML = '';
    GRADI.forEach(function (G9, i) { const b = document.createElement('button'), da = !sbloccato(Q.boss); b.className = 'grado ' + G9.k; b.id = 'g-' + G9.k; b.innerHTML = medaglia(i, !m[i]) + '<span><b></b><em></em><u></u><i></i></span>'; b.querySelector('b').textContent = G9.nome; b.querySelector('em').textContent = G9.med + (m[i] ? ': vinta!' : ''); b.querySelector('u').textContent = G9.vinta + ' monete a incontro, ' + G9.finale + ' per il boss'; b.querySelector('i').textContent = da ? i ? 'Sblocca ' + L[Q.boss].nome : 'Non sblocca ' + L[Q.boss].nome : ''; b.onclick = function () { gradoQ = i; SB.suoni.fai('tasto'); modo = 3; turno = 0; lottatori(); mostra('lottatori'); }; g.appendChild(b); }); mostra('difficolta'); }
  function nuovoTorneo(io) { const Q = TORNEI[torneoQ], altri = mescola(IDS.filter(function (q) { return q !== io && BOSSI.indexOf(q) < 0; })); T = { tipo: torneoQ, io: io, lista: altri.slice(0, 5).concat(io === Q.boss ? altri[5] : Q.boss), luoghi: mescola([0, 1, 2, 3, 4, 5]).slice(0, 5).concat(Q.arena), n: 0, prove: 0, tempo: 0, ab: abito[0], diff: gradoQ }; memoria.scrivi(Q.mem, T); }
  function torneoBuono(t, k) { const Q = TORNEI[k]; if (t) t.tipo = k; if (t && Array.isArray(t.lista) && Array.isArray(t.luoghi) && t.lista.length === 6 && t.io !== Q.boss && t.lista[5] !== Q.boss) { t.lista[5] = Q.boss; t.luoghi = t.luoghi.slice(0, 5).concat(Q.arena); }      /* i Tornei cominciati prima che arrivassero i boss */
    return t && IDS.indexOf(t.io) >= 0 && Array.isArray(t.lista) && t.lista.length === 6 && t.lista.every(function (q) { return IDS.indexOf(q) >= 0; }) && t.n >= 0 && t.n < 6 && Array.isArray(t.luoghi) && t.luoghi.length >= 6; }
  function tabellone() {
    torneoQ = T.tipo; const lui = T.lista[T.n], boss = T.n === 5; $('.schermo[data-nome=tabellone]').dataset.torneo = torneoQ; $('#tabNome').textContent = TORNEI[torneoQ].nome + ', ' + grado().nome; $('#tabTitolo').textContent = boss ? 'La finale' : 'Incontro ' + (T.n + 1) + ' di 5'; const s = $('#tabScala'); s.innerHTML = '';
    T.lista.forEach(function (id, i) { const b = document.createElement('div'); b.className = (i < T.n ? 'vinto ' : i === T.n ? 'ora ' : '') + (i === 5 ? 'boss' : ''); if (i <= T.n && !(i === 5 && i > T.n)) { const im = document.createElement('img'); im.alt = L[id].nome; im.src = mini(id); b.appendChild(im); } else b.textContent = i === 5 ? 'BOSS' : '?'; if (i === 5 && i > T.n) b.style.fontSize = '17px'; s.appendChild(b); });
    $('#tabIo').src = ritr(T.io, T.ab); $('#tabLui').src = SB.ritratti[lui]; $('#tabTesto').textContent = (boss ? 'Il boss è ' : 'Ti aspetta ') + L[lui].nome + ', ' + ARENE[T.luoghi[T.n]][0] + '. ' + (grado().boss === 0 ? ['Per scaldarti.', 'Con calma.', 'Con calma.', 'Con calma.', 'Comincia a fare sul serio.'] : grado().boss === 2 ? ['Qui picchiano forte da subito.', 'Nessuno sconto.', 'Nessuno sconto.', 'Nessuno sconto.', 'L\'ultimo prima del boss.'] : ['Facile, per scaldarti.', 'Comincia a fare sul serio.', 'Comincia a fare sul serio.', 'Qui picchiano forte.', 'Qui picchiano forte.']).concat([lui === TORNEI[torneoQ].boss ? TORNEI[torneoQ].sfida : 'Ha più vita e colpi più pesanti.'])[T.n] + ' Se vinci: ' + (boss ? grado().finale : grado().vinta) + ' monete.';
    $('#tabNuovo').hidden = !(T.n || T.prove); SB.suoni.preparaVoci([T.io, lui]); SB.suoni.luogo(T.luoghi[T.n]); SB.suoni.apri(); mostra('tabellone'); anticipa([T.io, lui], [comprato(T.io) ? T.ab : '', ''], T.luoghi[T.n]);
  }
  function combatti() { modo = 3; scelta = [T.io, T.lista[T.n]]; abito = [abitoBuono(T.io, comprato(T.io) ? T.ab : ''), '']; arena = T.luoghi[T.n]; comincia(); }
  function esitoTorneo(v) {      // dopo l'incontro: avanti, riprova, o campione
    T.tempo += Math.round(P.durata || 0); if (v !== 0) T.prove++; else T.n++;
    const Q9 = TORNEI[T.tipo]; if (T.n < 6) { memoria.scrivi(Q9.mem, T); if (v === 0) { SB.suoni.musica(false); SB.suoni.panino(false); setTimeout(tabellone, 0); return true; } return false; }
    memoria.scrivi(Q9.mem, null); const fatti = memoria.leggi(Q9.camp) || {}; const r = fatti[T.io]; if (!r || T.prove < r.prove || (T.prove === r.prove && T.tempo < r.tempo)) fatti[T.io] = { prove: T.prove, tempo: T.tempo }; memoria.scrivi(Q9.camp, fatti); const G9 = grado(), d9 = GRADI.indexOf(G9), prima9 = medaglie(T.tipo), gia = !!prima9[d9]; { const m = memoria.leggi('medaglie') || {}; prima9[d9] = 1; m[T.tipo] = prima9; memoria.scrivi('medaglie', m); } const manca = d9 === 0 && !sbloccato(Q9.boss) && T.lista[5] === Q9.boss, nuovo = d9 > 0 && T.lista[5] === Q9.boss && !sbloccato(Q9.boss); if (nuovo) memoria.scrivi(Q9.boss, { quando: Date.now() }); $('.schermo[data-nome=finale]').dataset.torneo = T.tipo; $('#finPre').textContent = 'Campione del ' + Q9.nome + ', ' + G9.nome; $('#finNuovo').textContent = manca ? 'Per sbloccare ' + L[Q9.boss].nome + ' vinci a Medio o a Difficile.' : Q9.premio; $('#finMed').innerHTML = medaglia(d9) + '<b>' + G9.med + (gia ? '' : '<small>Nuova!</small>') + '</b>';
    const min = Math.floor(T.tempo / 60) + ':' + ('0' + T.tempo % 60).slice(-2); $('#finRitratto').src = ritr(T.io, abitoBuono(T.io, T.ab)); $('#finNome').textContent = L[T.io].nome; $('#finTesto').textContent = FINALI[T.io] || ''; $('#finNuovo').hidden = !nuovo && !manca; $('#finDati').textContent = 'Tempo di lotta ' + min + '. ' + (T.prove ? T.prove === 1 ? 'Una sconfitta.' : T.prove + ' sconfitte.' : 'Imbattuto!') + ' Campioni sbloccati: ' + Object.keys(fatti).length + ' su ' + IDS.length + '.';
    SB.suoni.musica(false); SB.suoni.panino(false); SB.suoni.fai('potenzia'); mostra('finale'); if (nuovo) SB.suoni.voce(Q9.boss, 'scelta', 0.5); return true;
  }

  function comincia() {
    mostra('attesa'); $('#attesa').textContent = 'Entrano in ' + ARENE[arena][0];
    io = modo === 4 ? O.io : 0; tasti = modo === 4 ? O.tasti : presi; colpi = modo === 4 ? O.colpi : premuti; const ep = O && O.ep;
    SB.suoni.luogo(arena);
    setTimeout(function () {
      anticipo++; vestiti(scelta, abito);
      Promise.all([SB.vista.arena(arena), SB.vista.pronta(scelta[0], scelta[1]), SB.suoni.preparaBattaglia(), SB.suoni.preparaVoci(scelta)]).then(function () {
        if (modo === 4) { if (O && O.ep === ep) { O.pronto = true; SB.rete.manda({ t: 'pronto', e: ep }); siParte(); } else if (!O) return; return; }
        entra();
      }).catch(function (e) { $('#attesa').textContent = 'Non riesco ad aprire l\'arena. Ricarica la pagina.'; console.error(e); });
    }, 60);
  }
  function vestiti(chi, che) { [0, 1].forEach(function (i) { SB.vista.vesti(i, chi[i], abitoBuono(chi[i], che[i])); }); }
  function entra() {
        if (modo === 4) O.va = true;
        const seme9 = modo === 4 ? O.seme : (Date.now() & 0xffffff) + 1; vestiti(scelta, abito);
        SB.vista.prepara(scelta[0], scelta[1]); P = modo === 4 ? M.crea(scelta[0], scelta[1], arena, O.seme, false, O.da) : M.crea(scelta[0], scelta[1], arena, seme9, modo === 3 && T.n === 5 && grado().boss); if (modo === 5) M.allena(P); else P.eventi = modo === 4 ? !!O.ev : eventiSi();
        REG = modo === 5 ? null : { a: scelta[0], b: scelta[1], ab: abito.slice(), arena: arena, seme: seme9, boss: P.boss, da: modo === 4 ? O.da : null, ev: P.eventi, online: modo === 4, i: [], q: [], fine: 0, umiliati: 0 }; umiliato = -1; $('#danni').hidden = modo !== 5; $('#barre').classList.toggle('sacco', modo === 5); if (modo === 5) azzera();
        cervello = modo === 1 ? SB.cervello(bravura, Math.random) : modo === 3 ? SB.cervello(grado().cpu[T.n], Math.random) : null; window.PARTITA = P;
        [0, 1].forEach(function (i) { const h = $('#h' + i); h.querySelector('.nome').textContent = P.f[i].base.nome + (modo === 4 && i === io ? ' (tu)' : ''); }); $('#ora small').textContent = ARENE[arena][0];
        delete memo.bn; $('#bUlti').querySelector('span').textContent = L[scelta[io]].ultimate; [0, 1].forEach(function (i) { attesaT[i] = {}; presi[i].clear(); premuti[i].clear(); });
        ferma = false; resto = blocco = rallenta = 0; mostra('lotta'); misura(); SB.suoni.zitto(); SB.suoni.musica(true); SB.suoni.panino(false);
  }

  // ---------- online: due telefoni, la stessa partita calcolata su tutti e due. Viaggiano solo i tasti, con qualche passo di anticipo ----------
  const TIENI = ['sx', 'dx', 'para', 'basso'], PREMI = ['su', 'colpo', 'parola', 'calcio', 'spec', 'mossa', 'ulti'], SALTA = 1 << 11;
  const scrivi = function (t) { $('#statoOnline').textContent = t; };
  function scollega() { const v = O; O = null; if (modo === 4) { modo = 1; } $('#avviso').hidden = true; if (v) { presi.concat(premuti).forEach(function (s) { s.clear(); }); tasti = presi; colpi = premuti; io = 0; } }
  function lascia() { if (SB.rete && O) SB.rete.lascia(); scollega(); }
  // esce dal duello: online si torna nella sala, altrimenti al menu
  function fuori() { const on = SB.rete && SB.rete.dentro; lascia(); if (on) salaOnline(''); else mostra('menu'); }
  // la sala: chi c'e', chi sta combattendo, chi si puo' sfidare
  let gente = { altri: [], chiesta: '' }, offerta = null;
  function paginaOnline(t) { $('#stanza').hidden = true; $('#entrata').hidden = false; $('#onlineCasa').textContent = 'Menù'; scrivi(t || ''); mostra('online'); }
  function salaOnline(t) { $('#entrata').hidden = true; $('#stanza').hidden = false; $('#codice').textContent = SB.rete.codice; $('#onlineCasa').textContent = 'Esci dalla sala'; elenca(); if (t !== null) scrivi(t); mostra('online'); }
  function elenca() {
    const g = $('#gente'); g.innerHTML = ''; gente.altri.forEach(function (q) {
      const r = document.createElement('li'), n = document.createElement('div'), a = document.createElement('b'), st = document.createElement('span'), b = document.createElement('button'), mia = gente.chiesta === q.id; a.textContent = q.nome; st.textContent = q.diversa ? 'ha un\'altra versione: ricaricate la pagina' : q.occupato ? 'combatte contro ' + (q.con || 'qualcuno') : mia ? 'aspetto che accetti' : 'libero'; n.append(a, st); r.append(n);
      b.className = mia ? 'vuoto' : 'pieno'; b.textContent = mia ? 'Annulla' : 'Sfida'; b.disabled = q.occupato || q.diversa; b.onclick = function () { SB.suoni.fai('tasto'); scrivi(''); if (mia) SB.rete.ritira(); else if (offerta && offerta.id === q.id) { const w = offerta; offerta = null; SB.rete.accetta(w.id, w.k); } else SB.rete.sfida(q.id); }; r.append(b); g.append(r); });
    $('#solo').hidden = gente.altri.length > 0; $('#offerta').hidden = !offerta; if (offerta) $('#chiSfida').textContent = offerta.nome + ' ti sfida!';
  }
  function vaiInSala(k) { const n = $('#nomeIn').value.trim(); if (!n) { scrivi('Scrivi prima il tuo nome, così gli altri ti riconoscono.'); $('#nomeIn').focus(); return; } memoria.scrivi('nome', n); offerta = null; gente = { altri: [], chiesta: '' }; $('#entrata').hidden = true; scrivi('Entro nella sala ' + k + '…'); SB.rete.entra(k, n, arriva); }
  function creaStanza() { vaiInSala(SB.rete.nuovoCodice()); }
  function entraStanza(k) { k = (k || '').toUpperCase().replace(/[^A-Z]/g, ''); if (k.length !== 4) { scrivi('Il codice è di 4 lettere.'); return; } vaiInSala(k); }
  function sceltaOnline() { modo = 4; turno = 0; Object.assign(O, { mio: '', suo: '', riv: [false, false], ep: O.ep, pronto: false, lui: false }); P = null; ferma = false; $('#pausa').hidden = true; $('#avviso').hidden = true; SB.suoni.musica(false); SB.suoni.panino(false); lottatori(); mostra('lottatori'); }
  function hoScelto() { O.mio = scelta[0]; O.abMio = abitoBuono(O.mio, abito[0]); SB.rete.manda({ t: 'scelta', id: O.mio, ab: O.abMio }); tuttiScelti(); }
  function tuttiScelti() { if (!O.mio) return; if (!O.suo) { $('#attesa').textContent = 'Aspetto che scelga anche ' + O.nome; mostra('attesa'); return; } const nome = L[O.suo].nome; if (O.io === 0) { scelta = [O.mio, O.suo]; abito = [O.abMio, O.abSuo]; arene(); mostra('arene'); } else { $('#attesa').textContent = 'Contro ' + nome + '. ' + O.nome + ' sceglie l\'arena'; mostra('attesa'); anticipa([O.suo, O.mio], [O.abSuo, O.abMio]); } }
  function lancia(da) {      // solo chi ha creato la stanza: detta arena, seme e anticipo
    const g = SB.rete.giro || 80, m = { t: 'via', e: O.ep + 1, ids: da ? scelta : [O.mio, O.suo], arena: arena, seme: Math.floor(Math.random() * 0xffffff) + 1, d: Math.max(3, Math.min(9, Math.ceil(g / 2 / 16.7) + (SB.rete.diretto ? 2 : 4))), brano: SB.suoni.brano, da: da || null, ab: da ? abito : [O.abMio, O.abSuo], ev: da ? !!O.ev : eventiSi() }; SB.rete.manda(m); prepara(m);
  }
  function prepara(m) {
    abito = [0, 1].map(function (i) { return abitoBuono(m.ids[i], (m.ab || [])[i]); }); Object.assign(O, { ep: m.e, ev: !!m.ev, va: false, seme: m.seme, d: m.d, da: m.da, n: 0, fino: m.d - 1, code: [new Map(), new Map()], nuovi: false, r: m.d, suoR: 0, suoD: m.d, finestra: [0, 0, 99], vedo: null, dice: null, dicoN: 0, dettoN: -1, buone: 0, calma: 0, avanti: 0, storia: new Array(m.d).fill(0), mandatoA: 0, chiestoA: 0, conti: new Map(), pronto: false, lui: O.luiEp === m.e, riv: [false, false], salta: false, mossoA: performance.now(), tasti: [new Set(), new Set()], colpi: [new Set(), new Set()] });
    for (let i = 0; i < m.d; i++) { O.code[0].set(i, 0); O.code[1].set(i, 0); }
    (O.presto || []).forEach(function (q) { if (q.e === O.ep) ricevi(q); }); O.presto = (O.presto || []).filter(function (q) { return q.e > O.ep; });
    scelta = m.ids.slice(); arena = m.arena; if (!m.da) SB.suoni.brano = m.brano; modo = 4;
    if (m.da) { O.pronto = true; SB.rete.manda({ t: 'pronto', e: O.ep }); siParte(); } else comincia();
  }
  function siParte() { if (!O.pronto || !O.lui) { if (!O.da) $('#attesa').textContent = 'Aspetto il telefono dell\'altro'; return; } O.mossoA = performance.now(); if (O.da) { tasti = O.tasti; colpi = O.colpi; } entra(); }
  function ricevi(m) {
    if (!Array.isArray(m.m) || m.m.length > 400 || !(m.n >= 0)) return; const C2 = O.code[1 - O.io]; m.m.forEach(function (v, i) { if (!C2.has(m.n + i) && m.n + i >= O.n) C2.set(m.n + i, v); }); while (C2.has(O.r)) O.r++;
    if (m.r > O.suoR) O.suoR = m.r; if (m.g && m.g[2] > O.dettoN) { O.dettoN = m.g[2]; regola(m.g[0], m.g[1], m.d); }
  }
  // l'altro telefono dice con quanti passi di margine gli arrivano i miei tasti (il minimo e la media dell'ultimo mezzo secondo).
  // Se arrivano tardi li mando con piu' anticipo, se arrivano sempre comodi ne tolgo: cosi' il ritardo dei comandi resta il piu' basso possibile
  function regola(minimo, media, suoD) {
    if (minimo < 1) { O.d = Math.min(16, O.d + Math.min(3, 1 - minimo)); O.buone = 0; O.calma = 6; }
    else if (O.calma > 0) O.calma--; else if (minimo > 2) { if (++O.buone >= (minimo > 4 ? 1 : 3)) { O.d = Math.max(2, O.d - (minimo > 6 ? 2 : 1)); O.buone = 0; } } else O.buone = 0;
    if (O.vedo !== null && suoD > 0) O.avanti = (media - O.vedo - (O.d - suoD)) / 2;      // chi e' piu' avanti rallenta un filo, invece di fermarsi di colpo ad aspettare
  }
  function margine(v) { const w = O.finestra; w[0]++; w[1] += v; w[2] = Math.min(w[2], v); if (w[0] >= 30) { O.vedo = w[1] / w[0]; O.dice = [Math.round(w[2]), Math.round(O.vedo * 10) / 10, ++O.dicoN]; O.finestra = [0, 0, 99]; } }
  // un passo si fa solo quando ci sono i tasti di tutti e due
  function tocco() {
    const n = O.n; if (!O.va || !O.code[0].has(n) || !O.code[1].has(n)) { if (O.va && !O.fermoA) O.fermoA = performance.now(); return false; } O.mossoA = performance.now(); margine(O.fermoA ? -(O.mossoA - O.fermoA) / 16.7 : O.r - n); O.fermoA = 0;
    while (O.fino < n + O.d) {      // di solito e' un passo solo; due se serve piu' anticipo, nessuno se ne serve meno (i tasti premuti aspettano il prossimo)
    let m = 0; const f = ++O.fino; TIENI.forEach(function (k, i) { if (presi[0].has(k)) m |= 1 << i; }); PREMI.forEach(function (k, i) { if (premuti[0].has(k)) m |= 1 << (i + 4); }); premuti[0].clear(); if (O.salta) { m |= SALTA; O.salta = false; }
    let v = m; if (O.io === 0 && f % 20 === 0) { const b = SB.suoni.battito(); if (b) v = [m, b.quarto, P.t - b.n * b.quarto]; }      // il tempo della musica lo detta il primo telefono
    O.code[O.io].set(f, v); O.storia[f] = v; O.nuovi = true; }
    [0, 1].forEach(function (i) { let q = O.code[i].get(n); if (Array.isArray(q)) { P.quarto = q[1]; P.scarto = q[2]; q = q[0]; } TIENI.forEach(function (k, j) { if (q & (1 << j)) O.tasti[i].add(k); else O.tasti[i].delete(k); }); O.colpi[i].clear(); PREMI.forEach(function (k, j) { if (q & (1 << (j + 4))) O.colpi[i].add(k); }); if ((q & SALTA) && P.fase === 'fine') P.salta = true; O.code[i].delete(n); });
    O.n++; return true;
  }
  // dal server intermedio si spedisce un po' meno spesso; se manca un pezzo lo si richiede
  function spedisci() {
    const ora = performance.now(); if (ora - O.mossoA > 250 && ora - O.chiestoA > 250) { O.chiestoA = ora; SB.rete.manda({ t: 'manca', e: O.ep, n: O.n }); }
    if (O.nuovi && (SB.rete.diretto || ora - O.mandatoA > 30) || ora - O.mandatoA > 90) { O.nuovi = false; O.mandatoA = ora; const da = Math.max(O.suoR, O.fino - 60, 0); SB.rete.manda({ t: 'i', e: O.ep, n: da, m: O.storia.slice(da, O.fino + 1), r: O.r, d: O.d, g: O.dice }, ora - O.mossoA > 150); }      /* tutto quello che l'altro non ha ancora confermato: un pacchetto perso non ferma niente */ const fermo = performance.now() - O.mossoA > 700 && stato === 'lotta'; if ($('#avviso').hidden === fermo) { $('#avviso').textContent = O.pausaSua ? 'L\'altro ha messo in pausa' : 'Aspetto l\'altro telefono…'; $('#avviso').hidden = !fermo; } }
  // telefoni diversi sbagliano all'ultima cifra in modo diverso: si arrotonda a ogni passo, cosi' le due partite restano uguali
  function liscia(o, visti, h) { if (visti.has(o)) return h; visti.add(o); const K = Object.keys(o); for (let i = 0; i < K.length; i++) { const k = K[i], v = o[k]; if (k === 'base' || k === 'ev' || k === 'xp' || k === 'yp' || k === 'durata') continue; if (typeof v === 'number') { if (Number.isFinite(v)) { o[k] = Math.round(v * 1e6) / 1e6; h = (h * 31 + Math.round(v * 1e3)) % 1000003; } } else if (v && typeof v === 'object') h = liscia(v, visti, h); } return h; }
  function pareggia() { const h = liscia(P, new Set(), 7), n = O.n; if (n % 60 === 0) { SB.rete.manda({ t: 'h', e: O.ep, n: n, h: h }); confronta(n, h); } }
  function confronta(n, h) { if (!O.conti.has(n)) { O.conti.set(n, h); return; } const v = O.conti.get(n); O.conti.delete(n); if (v !== h) { O.storti = (O.storti || 0) + 1; if (O.io === 0 && P) lancia({ round: P.round, vinti: P.fase === 'fine' && P.vincitore >= 0 ? P.vinti.map(function (q, i) { return q - (i === P.vincitore ? 1 : 0); }) : P.vinti, shot: P.shot, righe: P.righe }); } }
  function rivincita() { O.riv[O.io] = true; $('#ancora').disabled = true; $('#ancora').textContent = 'Aspetto l\'altro…'; SB.rete.manda({ t: 'ancora' }); seRivincita(); }
  function seRivincita() { if (O.riv[0] && O.riv[1] && O.io === 0) lancia(); else if (O.riv[1 - O.io] && !O.riv[O.io]) $('#ancora').textContent = 'Vuole la rivincita: accetta'; }
  function arriva(m) {
    switch (m.t) {
      case 'dentro': if (stato === 'online' && !O) salaOnline(''); return;
      case 'sala': gente = m; if (offerta && !m.altri.some(function (q) { return q.id === offerta.id && !q.occupato; })) offerta = null; if (stato === 'online' && !$('#stanza').hidden) elenca(); return;
      case 'guasto': scrivi('Non riesco a collegarmi al server. Controlla internet: continuo a provare.'); return;
      case 'sfidato': if (!O) { const nuova = !offerta || offerta.k !== m.k; if (offerta && offerta.id !== m.id) return; offerta = { id: m.id, k: m.k, nome: m.nome }; if (nuova) SB.suoni.fai('perfetta'); elenca(); } return;
      case 'annullata': if (offerta && offerta.k === m.k) { offerta = null; elenca(); } return;
      case 'no': scrivi(m.perche === 'tempo' ? m.nome + ' non ha risposto.' : m.perche === 'occupato' ? m.nome + ' sta già combattendo.' : m.nome + ' non accetta la sfida.'); return;
    }
    if (m.t === 'aperto') { offerta = null; O = { io: m.io, nome: m.nome, ep: 0, presto: [] }; SB.rete.manda({ t: 'ciao', v: SB.versione }); sceltaOnline(); return; }
    if (m.t === 'chiuso') { SB.suoni.zitto(); SB.suoni.musica(false); SB.suoni.panino(false); P = null; ferma = false; $('#pausa').hidden = true; scollega(); salaOnline(m.perche === 'muto' ? 'Ho perso il collegamento con ' + m.nome + '.' : m.nome + ' è uscito dal duello.'); return; }
    if (!O) return;
    switch (m.t) {
      case 'ciao': if (m.v !== SB.versione) { SB.rete.lascia(); scollega(); P = null; salaOnline('Avete due versioni diverse del gioco: ricaricate la pagina tutti e due.'); } break;
      case 'scelta': if (!L[m.id]) break; O.suo = m.id; O.abSuo = abitoBuono(m.id, m.ab); if (O.mio && (stato === 'attesa' || stato === 'arene')) tuttiScelti(); break;
      case 'via': if (O.io === 1 && m.e > O.ep && L[m.ids[0]] && L[m.ids[1]] && ARENE[m.arena]) prepara(m); break;
      case 'pronto': O.luiEp = m.e; if (m.e === O.ep) { O.lui = true; siParte(); } break;
      case 'i': if (m.e === O.ep && O.code) ricevi(m); else if (m.e > O.ep && O.presto.length < 400) O.presto.push(m); break;
      case 'manca': if (m.e === O.ep && O.storia && m.n >= 0) { const q = O.storia.slice(m.n, m.n + 200); if (q.length) SB.rete.manda({ t: 'i', e: O.ep, n: m.n, m: q }); } break;
      case 'h': if (m.e === O.ep && O.conti) confronta(m.n, m.h); break;
      case 'pausa': O.pausaSua = !!m.si; break;
      case 'ancora': if (O.riv) { O.riv[1 - O.io] = true; seRivincita(); } break;
      case 'cambia': sceltaOnline(); break;
    }
  }

  // ---------- comandi ----------
  const TASTI = { KeyA: [0, 'sx'], KeyD: [0, 'dx'], KeyW: [0, 'su'], KeyS: [0, 'para'], KeyX: [0, 'basso'], KeyF: [0, 'colpo'], KeyG: [0, 'parola'], KeyH: [0, 'spec'], KeyY: [0, 'mossa'], KeyR: [0, 'ulti'], KeyT: [0, 'calcio'],
    ArrowLeft: [1, 'sx'], ArrowRight: [1, 'dx'], ArrowUp: [1, 'su'], ArrowDown: [1, 'para'], Period: [1, 'basso'], KeyJ: [1, 'colpo'], KeyK: [1, 'parola'], KeyL: [1, 'spec'], KeyO: [1, 'mossa'], KeyP: [1, 'ulti'], KeyI: [1, 'calcio'] };
  addEventListener('keydown', function (e) { if (stato !== 'lotta') return; if (e.code === 'Escape') { pausa(); return; } const t = TASTI[e.code]; if (!t || e.repeat) { if (t) e.preventDefault(); return; } e.preventDefault(); const i = modo === 2 ? t[0] : 0; presi[i].add(t[1]); premuti[i].add(t[1]); });
  addEventListener('keyup', function (e) { const t = TASTI[e.code]; if (t) presi[modo === 2 ? t[0] : 0].delete(t[1]); });
  // un tocco salta il balletto (non subito: chi stava ancora martellando i tasti non deve perderselo)
  function saltaBallo() { if (stato !== 'lotta' || !P || ferma || P.fase !== 'fine' || P.vincitore < 0) return; const F = P.f[P.vincitore]; if (F.st === 'vince' && F.t > 1.2) { if (O) O.salta = true; else P.salta = true; } }
  addEventListener('pointerdown', saltaBallo); addEventListener('keydown', function (e) { if (!e.repeat) saltaBallo(); });
  const dita = new Map();
  function sotto(x, y) { const el = document.elementFromPoint(x, y); const b = el && el.closest('[data-tasto]'); if (b) return b.dataset.tasto;      // il dito cade tra due tasti: vale il piu' vicino
    let m = 26, v = null; Z.querySelectorAll('[data-tasto]').forEach(function (q) { const r = q.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (d < m) { m = d; v = q.dataset.tasto; } }); return v; }
  function tocca(id, k) { const v = dita.get(id); if (v === k) return; dita.set(id, k); if (k) { premuti[0].add(k); if (navigator.vibrate) try { navigator.vibrate(7); } catch (x) {} } rinfresca(); }
  function rinfresca() { const s = new Set(dita.values()); ['sx', 'dx', 'para', 'basso', 'su', 'colpo', 'parola', 'calcio', 'spec', 'mossa', 'ulti'].forEach(function (k) { if (s.has(k)) presi[0].add(k); else if (coperti.has(k)) presi[0].delete(k); const b = document.querySelector('[data-tasto="' + k + '"]'); if (b) b.classList.toggle('giu', s.has(k)); }); coperti = s; }
  let coperti = new Set();
  const Z = $('#comandi');
  Z.addEventListener('pointerdown', function (e) { const k = sotto(e.clientX, e.clientY); if (!k) return; e.preventDefault(); try { e.target.releasePointerCapture(e.pointerId); } catch (x) {} tocca(e.pointerId, k); });
  addEventListener('pointermove', function (e) { if (!dita.has(e.pointerId)) return; const k = sotto(e.clientX, e.clientY), v = dita.get(e.pointerId), M2 = ['sx', 'dx', 'su', 'basso']; if (M2.indexOf(v) >= 0 && k && M2.indexOf(k) >= 0) tocca(e.pointerId, k); });
  ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function (e) { if (dita.delete(e.pointerId)) rinfresca(); }); });
  ['contextmenu', 'selectstart', 'dblclick'].forEach(function (n) { Z.addEventListener(n, function (e) { e.preventDefault(); }); }); Z.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
  function leggi(i) { const I = {}; ['sx', 'dx', 'para', 'basso'].forEach(function (k) { I[k] = tasti[i].has(k); }); ['su', 'colpo', 'parola', 'calcio', 'spec', 'mossa', 'ulti'].forEach(function (k) { I[k] = colpi[i].has(k); }); return I; }
  // un tocco dato un attimo prima che il lottatore sia pronto non va perso
  const attesaT = [{}, {}];
  function consuma(i) { const F = P.f[i], a = attesaT[i]; colpi[i].forEach(function (k) { a[k] = 0.24; }); colpi[i].clear(); Object.keys(a).forEach(function (k) { a[k] -= M.DT; if (a[k] <= 0) delete a[k]; }); const I = leggi(i); ['su', 'colpo', 'parola', 'calcio', 'spec', 'mossa', 'ulti'].forEach(function (k) { I[k] = a[k] !== undefined; }); if (F.t > 0.06 && ((F.st === 'salto' && F.y > 0.26) || F.st === 'calcio' || F.st === 'colpo')) { if (I.calcio) delete a.calcio; if (I.colpo && F.st !== 'colpo') delete a.colpo; }
    if (F.st === 'fermo' || F.st === 'colpo') { if (I.colpo && (F.st === 'colpo' || F.cdColpo <= 0)) delete a.colpo; if (F.st === 'fermo') ['su', 'parola', 'calcio', 'spec', 'mossa', 'ulti'].forEach(function (k) { if (I[k]) delete a[k]; }); } if (F.st === 'avanti' && I.colpo) delete a.colpo; return I; }

  // ---------- barre e scritte ----------
  const memo = {};
  function metti(k, v, f) { if (memo[k] !== v) { memo[k] = v; f(v); } }
  function barre() {
    P.f.forEach(function (F, i) { const h = $('#h' + i); metti('v' + i, (F.vita / F.base.vita).toFixed(3), function (v) { h.querySelector('.vita i').style.transform = 'scaleX(' + v + ')'; h.querySelector('.vita u').style.transform = 'scaleX(' + v + ')'; h.querySelector('.num').textContent = Math.ceil(F.vita); }); metti('s' + i, F.spec.toFixed(2), function (v) { h.querySelector('.spec i').style.transform = 'scaleX(' + v + ')'; h.querySelector('.spec').classList.toggle('piena', F.spec >= 1); }); metti('w' + i, P.vinti[i], function (v) { h.querySelectorAll('.round b').forEach(function (b, j) { b.classList.toggle('si', j < v); }); }); });
    metti('t', Math.ceil(P.tempo), function (v) { $('#ora b').textContent = v; });
    const F = P.f[io]; { const senza = F.id === 'von' && F.righe >= 3 || F.shot >= 3, basta = false; const um2 = P.fase === 'umilia' && P.vincitore === io && !P.um && !P.premuto && !!SB.UMILIAZIONI[F.id + '2']; metti('bs', um2 || P.fase !== 'umilia' && F.spec >= M.costo(F) && !basta && !(F.fiacco > 0), function (v) { $('#bSpec').classList.toggle('pronto', v); }); metti('bz', F.spec >= M.prezzo(F) && !F.asta && !senza && !(F.fiacco > 0), function (v) { $('#bMossa').classList.toggle('pronto', v); }); metti('bn', F.id + F.shot + F.righe + um2, function () { $('#bSpec').firstChild.nodeValue = um2 ? 'Umilia!' : 'Speciale'; $('#bSpec').classList.toggle('umilia', um2); $('#bSpec').querySelector('span').textContent = um2 ? SB.UMILIAZIONI[F.id + '2'].nome : F.base.speciale; $('#bMossa').querySelector('span').textContent = F.base.avanti + (F.id === 'von' ? ' ' + F.righe + '/3' : F.base.shot ? ' ' + F.shot + '/3' : ''); }); } metti('bu', P.fase === 'umilia' ? (P.vincitore === io && !P.um && !P.premuto ? 'um' : '') : F.ulti && M.sottoMeta(F), function (v) { const b = $('#bUlti'); b.classList.toggle('pronto', !!v); b.firstChild.nodeValue = v === 'um' ? 'Umilia!' : 'Ultimate'; b.querySelector('span').textContent = v === 'um' ? SB.UMILIAZIONI[F.id].nome : F.base.ultimate; });
    metti('bf', F.fiacco > 0, function (v) { ['para', 'su', 'basso'].forEach(function (k) { const n = $('[data-tasto=' + k + ']'); if (n) n.classList.toggle('scarico', v); }); });
    metti('bp', F.cdParola > 0 || F.fiacco > 0, function (v) { $('[data-tasto=parola]').classList.toggle('scarico', v); }); metti('bk', F.cdCalcio > 0 || F.fiacco > 0, function (v) { $('[data-tasto=calcio]').classList.toggle('scarico', v); }); metti('bc', F.fiacco > 0 || F.cdColpo > 0.35 && !(F.base.tiro && F.cdTiro <= 0 && Math.abs(P.f[0].x - P.f[1].x) > F.base.portata + (F.base.lontano || 0.75)), function (v) { $('[data-tasto=colpo]').classList.toggle('scarico', v); });
    const bol = $('#fumetti'); [].forEach.call(bol.children, function (n) { if (n.dataset.i !== undefined) piazza(n, +n.dataset.i); });
  }
  function piazza(n, i) { const F = i === 2 ? P.zio && { x: P.zio.x, y: 0.1 } : P.f[i]; if (!F) return; const p = SB.vista.schermo(F.x, F.y + (F.base && F.base.cm < 160 ? 1.85 : 2.12)), w = $('#scena').clientWidth, m = n.offsetWidth / 2 + 8; n.style.transform = 'translate(-50%,-100%) translate(' + Math.max(m, Math.min(w - m, p[0])) + 'px,' + Math.max(n.offsetHeight + 84, p[1]) + 'px)'; }
  function dice(i, t, ms) { if (!t) return; const v = document.querySelector('.frase[data-i="' + i + '"]'); if (v) v.remove(); const d = document.createElement('div'); d.className = 'frase'; d.dataset.i = i; d.textContent = t; $('#fumetti').appendChild(d); piazza(d, i); setTimeout(function () { d.remove(); }, ms || 1500); }
  function scritta(x, y, t, c) { const d = document.createElement('div'), p = SB.vista.schermo(x, y); d.className = 'scritta ' + (c || ''); d.textContent = t; d.style.top = Math.max(96, p[1]) + 'px'; $('#fumetti').appendChild(d); { const w = $('#scena').clientWidth, m = d.offsetWidth / 2 + 8; d.style.left = Math.max(m, Math.min(w - m, p[0])) + 'px'; } setTimeout(function () { d.remove(); }, 800); }
  function grande(t, s, ms) { const g = $('#grande'); g.innerHTML = ''; const b = document.createElement('b'); b.textContent = t; g.appendChild(b); if (s) { const q = document.createElement('span'); q.textContent = s; g.appendChild(q); } g.classList.remove('via'); void g.offsetWidth; g.classList.add('via'); clearTimeout(grande.t); grande.t = setTimeout(function () { g.classList.remove('via'); }, ms || 1300); }

  // Genos dopo la vittoria: parla dopo il fulmine, mentre fuma. Con piu' frasi: la stessa sui due telefoni, mai due volte di fila
  let ultimaG = -1;
  function vintoGenos(F) {
    const p = P, V = [{ k: 'vince1', t: F.versione ? 5.9 : 2.4, testo: 'Scusa, ma quando è che arriva il vero nemico?', ms: 2500 }, { k: 'vince2', t: F.versione ? 5.9 : 2.4, testo: 'È stato facile come rubare un bambino delle caramelle… Era così, vero?', ms: 3800 }];
    let k = Math.abs(Math.round(F.x * 997 + p.f[1 - F.i].x * 613 + p.round * 7)) % V.length; if (k === (O ? p.fraseG : ultimaG)) k = (k + 1) % V.length; if (p.um && p.um.id === 'genos2') k = 0; p.fraseG = ultimaG = k; const q = V[k];
    (function aspetta() { if (P !== p || F.st !== 'vince') return; if (F.t < q.t) { setTimeout(aspetta, 60); return; } dice(F.i, q.testo, q.ms); SB.suoni.voce('genos', q.k); })();
  }
  let ueN = 0; const detta = [];                                       // l'ultima frase di ognuno: non si ripete due volte di fila
  function evento(e) {
    SB.vista.evento(e, P); const S = SB.suoni.fai, F = P.f[e.i], id = F && (F.copia || F.id);      // con l'Onniscenza Etapo prende anche la voce dell'altro
    switch (e.e) {
      case 'round': if (e.n > 1) SB.suoni.zitto(); if (modo === 5) grande('Allenamento', P.f[0].base.nome + ' contro il sacco', 1700); else grande('Round ' + e.n, P.f[0].base.nome + ' contro ' + P.f[1].base.nome, 1700); SB.suoni.panino(false); break;
      case 'via': grande('Botte!', '', 700); S('via'); break;
      case 'fendente': if (id === 'genos') { const tk = function (q, v, ms) { setTimeout(function () { SB.suoni.effetto('genos', q, v); }, ms); }; if (e.n === 0) tk('tic', 0.16, 0); else if (e.n === 1) tk('tac', 0.32, 0); else { tk('tic', 0.52, 0); tk('tac', 0.7, 130); } } S(id === 'emma' ? 'graffio' : id === 'arbi' ? 'elastico' : 'fendente'); if (id === 'peter') { if (e.n >= SB.motore.colpiMax(F) - 1) { S('salto'); SB.suoni.voceSe('peter', 'backflip'); } else SB.suoni.grido('peter', 'salto'); break; } if (SB.suoni.parlotta(id) || SB.suoni.combo(id, e.n)) break; if (Math.random() < 0.7) SB.suoni.verso(id); break;
      case 'colpo': if (P.f[e.da].id === 'kevin' && e.tipo === 'colpo') S(P.f[e.da].n % 3 === 1 ? 'schiaffo' : 'lama'); if (id === 'patryk') SB.suoni.taci(id); if (P.f[e.da].id === 'patryk' && e.tipo === 'colpo' && !SB.vista.maniNude(e.da)) { S('vetro'); SB.vista.evento({ e: 'schegge', i: e.i, x: e.x, lato: P.f[e.da].lato, forte: e.forte }, P); } if (P.f[e.da].id === 'cappels' && (e.tipo === 'colpo' || e.tipo === 'extra') && !SB.vista.maniNude(e.da)) { S('legno'); SB.vista.evento({ e: 'brace', i: e.i, x: e.x, lato: P.f[e.da].lato, forte: e.forte }, P); } S(P.f[e.da].id === 'arbi' && e.tipo === 'colpo' ? 'schiaffo' : e.forte ? 'forte' : 'colpo'); if (e.tipo === 'extra' && !e.forte) break; blocco = Math.max(blocco, e.forte ? 0.07 : 0.02); if (e.tempo) { scritta(e.x, 1.9, 'A tempo!', 'giallo'); S('tempo'); } else if (e.critico) scritta(e.x, 1.9, 'Critico!', 'rosso'); if (e.forte && navigator.vibrate) try { navigator.vibrate(25); } catch (x) {} break;
      case 'coltellata': S('lama'); break;
      case 'parata': S('parata'); scritta(e.x, 1.95, 'Parato'); break;
      case 'abbassato': S('fendente'); scritta(e.x, e.bassa ? 1.95 : 1.75, e.bassa ? 'Troppo in alto!' : 'Sotto!', 'giallo'); break;
      case 'schivata': S('fendente'); scritta(e.x, 1.95, 'Schivato'); break;
      case 'evitata': scritta(e.x, 2.0, 'Evitata!', 'giallo'); break;
      case 'interrotto': if (F.id === 'etapo') SB.suoni.zitto(); if (id === 'kevin' && e.che === 'ulti' || id === 'victor') SB.suoni.zitto(); if (id === 'genos' && e.che === 'avanti') SB.suoni.inciso(); if (id === 'johan' || ((id === 'cappels' || id === 'emma') && e.che === 'speciale') || (id === 'cappels' && e.che === 'parola') || (id === 'herzeg' && e.che === 'parola') || id === 'peter' || id === 'kiai' && e.che !== 'speciale' || id === 'patryk' && (e.che === 'avanti' || e.che === 'speciale')) SB.suoni.zitto(); scritta(e.x, 2.05, e.che === 'ulti' ? id === 'kiai' ? 'Festa rovinata!' : id === 'victor' ? 'Slot in tilt!' : 'Addio panino' : id === 'patryk' && e.che === 'speciale' ? 'Rovesciato!' : 'Interrotto', 'viola'); { const f = document.querySelector('.frase[data-i="' + e.i + '"]'); if (f) f.remove(); } break;
      case 'tiro': S(e.tipo === 'sparo' && SB.vista.cromo(e.i) ? 'arcoR' : e.tipo); if (Math.random() < 0.7) SB.suoni.verso(id); break;
      case 'onda': S('onda'); break;
      case 'ambra': S('ambra'); blocco = Math.max(blocco, 0.1); scritta(e.x, 2.4, 'Danni +50%!', 'grosso'); break;
      case 'liberato': S('frantumi'); break;
      case 'scheggiata': S('scheggia'); scritta(e.x, 2.3, '×1,5', 'giallo'); break;
      case 'parola': { const L2 = FRASI[id].parola, altre = L2.filter(function (x) { return L2.length === 1 || x !== detta[e.i]; }), q = altre[Math.floor(Math.random() * altre.length)]; detta[e.i] = q; if (q.voce) { dice(e.i, q.testo, q.ms); if (!SB.suoni.voce(id, q.voce)) SB.suoni.borbotta(id, 0.6); break; } dice(e.i, q, 1300); if (SB.suoni.verso(id)) SB.suoni.verso(id, 0.32); else SB.suoni.borbotta(id, 0.6); break; }
      case 'offeso': S('offeso'); scritta(e.x, 1.95, e.quanto > 0.005 ? '-' + Math.round(e.quanto * 100) + '% mana' + (e.critico ? '!' : '') : 'Mana già a zero', 'viola'); break;
      case 'calcio': S('fendente'); if (SB.suoni.parlotta(id)) break; if (Math.random() < 0.7) SB.suoni.verso(id); break;
      case 'perfetta': S('perfetta'); blocco = Math.max(blocco, 0.12); scritta(e.x, 2.05, 'Parata perfetta!', 'grosso'); break;
      case 'lancetta': if (SB.suoni.effetto('genos', 'lancetta', 0.95)) S('giravento'); else S('lancetta'); break;
      case 'ambrata': S('frantumi'); scritta(e.x, 2.35, 'Ambra: danni x1,5!', 'giallo'); break; case 'formiche': S('formiche'); break; case 'assalite': S('assalto'); scritta(e.x, 2.35, 'Le formiche!', 'grosso'); break; case 'morsa': S('morsetto'); if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {} break; case 'scrollate': S('scatta'); break;
      case 'shot': S('bicchiere'); S('potenzia'); if (e.n === 2) { setTimeout(function () { if (stato === 'lotta' && P && P.fase === 'lotta') { dice(e.i, FRASI.patryk.shot2, 2400); SB.suoni.voce(id, 'shot2'); } }, 1350); } scritta(F.x, 2.45, 'Shot ' + e.n + ' di 3', 'grosso'); setTimeout(function () { scritta(F.x, 2.15, '+4 Forza, +4 Carisma, +3 Velocità', 'giallo'); }, 350); break;
      case 'sobrio': S('spenta'); scritta(F.x, 2.2, e.n ? 'Uno shot in meno' : 'Di nuovo sobrio', ''); break;
      case 'scatto': S('fendente'); S('lama'); break;
      case 'nonmolla': scritta(e.x, 2.2, id === 'kiai' ? 'La festa continua!' : id === 'victor' ? 'Continua a giocare!' : 'Non molla il panino!', 'giallo'); break;
      case 'uahu': if (!SB.suoni.voce('patryk', 'ulti')) S('uahu'); S('tonfo'); if (navigator.vibrate) try { navigator.vibrate(60 + 40 * e.n); } catch (x) {} break;
      case 'investe': S('colpo'); break;
      case 'mira': SB.suoni.parlotta(id); S('mira'); break;
      case 'nero': S('nero'); scritta(F.x + F.lato * 0.6, 2.15, 'Raggio nero', 'grosso'); blocco = Math.max(blocco, 0.06); if (navigator.vibrate) try { navigator.vibrate(40); } catch (x) {} break;
      case 'ipnosi': S('confuso'); scritta(e.x, 2.3, 'Ipnotizzato!', 'viola'); break;
      case 'sestesso': S(e.k === 3 ? 'forte' : 'colpo'); scritta(e.x, 2.05, ['Da solo!', 'Ancora!', 'Sbam!'][e.k - 1], 'giallo'); if (navigator.vibrate) try { navigator.vibrate(20); } catch (x) {} break;
      case 'rubata': { const O = P.f[1 - e.i], nudo = ['emma', 'arbi', 'lorenza', 'kiai'].indexOf(O.id) >= 0; S(nudo ? 'fendente' : 'rubaM'); scritta(e.x, 2.3, nudo ? 'Ora tocca a lui!' : 'Arma rubata!', 'grosso'); break; }
      case 'fruga': S('frugaM'); break;
      case 'offre': S('scatolaV'); { const O9 = P.f[1 - e.i]; scritta(O9.x, 2.3, 'Li vuoi? Para = no', 'grosso'); } break;
      case 'graditi': S('gnam'); S('cura'); scritta(e.x, 2.05, 'Buoni!', 'verde'); scritta(F.x, 2.3, 'Carisma e Mana x2!', 'grosso'); break;
      case 'rifiutati': SB.suoni.zitto(); S('offeso'); dice(e.i, FRASI.victor.offeso, 1100); if (!SB.suoni.voce('victor', 'offeso')) SB.suoni.borbotta('victor', 0.5); scritta(e.x, 2.3, 'Salta!', 'grosso'); break;
      case 'furto': S('frugaM'); scritta(e.x, 2.3, '-2 a tutto', 'rosso'); scritta(F.x - F.lato * 0.5, 2.1, '+2 a tutto', 'verde'); break;
      case 'banconota': S('bancV', e.k); break;
      case 'slot': S('slotV'); break;
      case 'rullo': S('rulloV', e.k); if (e.k === 3 && !e.q) S('persoV'); if (navigator.vibrate) try { navigator.vibrate(20); } catch (x) {} break;
      case 'cendino': if (e.si) { S('accendeM'); scritta(F.x, 2.35, 'Ce l\'aveva!', 'grosso'); } else { S('pesta'); scritta(F.x, 2.35, 'Niente cendino!', 'grosso'); } break;
      case 'tiroC': S('tiroM'); break;
      case 'curato': S('cura'); scritta(e.x, 2.2, '+' + e.v + ' vita', 'verde'); break;
      case 'spegne': S('buio'); if (navigator.vibrate) try { navigator.vibrate(40); } catch (x) {} break;
      case 'demone': S('demoneM'); if (navigator.vibrate) try { navigator.vibrate([90, 40, 160]); } catch (x) {} break;
      case 'morso9': if (e.k) S('masticaM'); else { S('morsoM'); blocco = Math.max(blocco, 0.12); scritta(e.x, 2.6, 'GNAM!', 'grosso'); } if (navigator.vibrate) try { navigator.vibrate(e.k ? 40 : 160); } catch (x) {} break;
      case 'sputato': S('sputa'); break;
      case 'zio': S('passi'); setTimeout(function () { if (P && P.zio) dice(2, 'Zio Mauro', 700); if (P && P.zio) S('sniff'); }, 640); break;
      case 'speed': S('potenzia'); scritta(F.x, 2.45, 'Speed ' + e.n + ' di 3', 'grosso'); setTimeout(function () { scritta(F.x, 2.15, '+' + e.q + ' Intelletto, +' + e.q + ' Destrezza', 'giallo'); }, 350); break;
      case 'lanciata': S('fendente'); S('miccia'); break;
      case 'quante': scritta(F.x, 2.2, e.n + ' volte!', 'grosso'); break;
      case 'lacrima': S('lacrima'); break; case 'spruzzo': S('schizzo'); if (e.para) scritta(e.x, 1.95, 'Parato'); break;
      case 'festa': S('trombetta'); scritta(P.f[1 - e.i].x, 2.3, 'Salta!', 'grosso'); break;
      case 'pacco': S('pacco'); blocco = Math.max(blocco, 0.012); break;
      case 'urlo': if (e.n === 0) urliVeri = SB.suoni.voce('lorenza', 'ulti'); if (!urliVeri) S('urlo', e.n); if (navigator.vibrate) try { navigator.vibrate(25 + 12 * e.n); } catch (x) {} break;
      case 'maradona': S('maradona'); blocco = Math.max(blocco, 0.12); scritta(e.x, 1.6, 'BOOOM!', 'grosso'); if (navigator.vibrate) try { navigator.vibrate(120); } catch (x) {} break;
      case 'dio': if (!SB.suoni.voce('von', 'ulti')) S('divino'); break;
      case 'ascia': S('asciaE'); blocco = Math.max(blocco, 0.08); if (navigator.vibrate) try { navigator.vibrate(90); } catch (x) {} break;
      case 'segno': { const O = P.f[1 - e.i]; scritta(e.x, 2.25, 'Spostati!', 'grosso'); if (O.i === io) ['sx', 'dx'].forEach(function (k) { const b = $('[data-tasto=' + k + ']'); if (!b) return; b.classList.add('ora'); setTimeout(function () { b.classList.remove('ora'); }, 1100); }); break; }
      case 'colonna': S('colonnaE'); blocco = Math.max(blocco, 0.05); if (navigator.vibrate) try { navigator.vibrate(e.preso ? 220 : 90); } catch (x) {} break;
      case 'raggioLuce': S('raggioLuce'); if (navigator.vibrate) try { navigator.vibrate(80); } catch (x) {} break;
      case 'arrabbiato': S('confuso'); scritta(e.x, 2.3, 'Che nervi!', 'rosso'); break;
      case 'mancato': scritta(F.x + F.lato * 0.4, 2.05, 'A vuoto!', 'rosso'); S('fendente'); break;
      case 'avvinghiato': S('elastico'); break; case 'canta': if (!SB.suoni.voce('arbi', 'cestfacil')) S('canto'); break; case 'mollato': if (id) SB.suoni.zitto(); S('elastico'); break;
      case 'bimbi': S('campanelli'); scritta(F.x, 2.6, e.n + ' in arrivo!', 'giallo'); break;
      case 'investito': S('bici'); S('forte'); scritta(e.x + (e.k % 2 ? 0.3 : -0.3), 2.1, '×' + e.k, 'giallo'); if (navigator.vibrate) try { navigator.vibrate(25); } catch (x) {} break;
      case 'avanti': if (id === 'victor') SB.suoni.voce('victor', 'avanti'); if (id === 'mubarak') { dice(e.i, 'Ce l\'hai cendino?', 1900); if (!SB.suoni.voce('mubarak', 'cendino')) SB.suoni.borbotta(id, 0.6); } if (id === 'kiai') { dice(e.i, FRASI.kiai.palle, 3300); SB.suoni.voce('kiai', 'palle'); } if (id === 'etapo') { S('evocaE'); SB.suoni.voce('etapo', 'avanti'); } if (id === 'peter') { dice(e.i, 'Lanciafiamme madafakka!', 1500); SB.suoni.voce('peter', 'avanti'); } if (id === 'ricky') { dice(e.i, FRASI.ricky.cugino, 2000); if (!SB.suoni.voce('ricky', 'cugino')) SB.suoni.borbotta('ricky', 0.6); break; } if (id === 'cappels') SB.suoni.voce('cappels', 'extrabeat'); if (id === 'herzeg') SB.suoni.voce('herzeg', 'patria'); if (id === 'johan') SB.suoni.voce('johan', 'lego'); if (id === 'kevin') SB.suoni.voce('kevin', 'avanti'); if (id === 'genos') SB.suoni.inciso('genos', 'ambra'); if (id === 'lorenza') { dice(e.i, FRASI.lorenza.speciale, 1300); if (!SB.suoni.voce('lorenza', 'sorpresa')) SB.suoni.borbotta(id, 0.4); } if (id === 'patryk') { S('scatta'); SB.suoni.voce('patryk', 'coltellino'); } if (id === 'von') { if (!SB.suoni.voce('von', 'speed')) S('fischio'); } grandeMossa(L[id].scambio ? L[id].speciale : L[id].avanti, e.i); break;
      case 'sparisce': S('sparisce'); break; case 'riappare': if (!SB.suoni.voce('emma', 'capelli')) S('graffio'); break;
      case 'sanguina': scritta(e.x, 2.1, 'Sanguina!', 'rosso'); break;
      case 'unghiata': S('graffio'); S('lama'); if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {} break;
      case 'luce': S('forte'); blocco = Math.max(blocco, 0.1); break;
      case 'arriva': S('fischio'); break;
      case 'tinta': scritta(e.x, 2.1, e.q === 0 ? 'Brucia!' : e.q === 1 ? 'Rallentato' : '+' + Math.round(e.v) + ' vita', e.q === 0 ? 'rosso' : e.q === 1 ? 'blu' : 'verde'); S(e.q === 0 ? 'fuoco' : e.q === 1 ? 'goccia' : 'cura'); break;
      case 'squarcio': S('strappo'); blocco = Math.max(blocco, 0.12); break;
      case 'taglio': S(e.k ? 'colpo' : 'forte'); if (navigator.vibrate) try { navigator.vibrate(30); } catch (x) {} break;
      case 'patria': S('tonfo'); S('patria'); scritta(F.x, 2.2, 'Danni ridotti del 40%', 'giallo'); if (navigator.vibrate) try { navigator.vibrate(30); } catch (x) {} break;
      case 'ripresa': S('fendente'); break;
      case 'lego': S('manciata'); break; case 'spintone': S('pesta'); break; case 'scivola': S('scivola'); break; case 'seduto': S('mattoni'); S('forte'); scritta(e.x, 1.5, 'Lego in culo!', 'grosso'); if (navigator.vibrate) try { navigator.vibrate(45); } catch (x) {} break; case 'puntura': S('puntura'); break;
      case 'spenta': S('spenta'); break;
      case 'boom': S('boom'); blocco = Math.max(blocco, 0.1); scritta(e.x, 1.5, 'Boom!', 'grosso'); break;
      case 'sillaba': S('sillaba'); { const v = P.f[1 - e.i]; scritta(v.x, 2.1, '×' + e.n, 'giallo'); } break;
      case 'allunga': S('tempo'); scritta(F.x, 2.2, 'A tempo! Ancora!', 'grosso'); break;
      case 'volante': S('salto'); S('fendente'); if (SB.suoni.parlotta(id)) break; if (Math.random() < 0.7) SB.suoni.verso(id); break;
      case 'spazzata': S('fendente'); if (SB.suoni.parlotta(id)) break; if (Math.random() < 0.6) SB.suoni.verso(id); break;
      case 'volato': S('forte'); scritta(e.x, 2.2, 'In volo!', 'giallo'); break;
      case 'stordito': S('confuso'); scritta(e.x, 2.15, 'Stordito!', 'giallo'); break;
      case 'guardia': S('parata'); S('forte'); scritta(e.x, 2.05, 'Parata rotta!', 'grosso'); break;
      case 'speciale': if (id === 'victor') { dice(e.i, FRASI.victor.soldi, 1500); if (!SB.suoni.voce('victor', 'speciale')) SB.suoni.borbotta(id, 0.9); } if (id === 'mubarak') { dice(e.i, 'Zi zi zi…', 2300); S('ziziM'); } if (e.copia) { S('onnisc'); grandeMossa('Onniscenza: ' + L[e.copia].speciale, e.i); if (e.copia === 'patryk') { S('scatta'); SB.suoni.voce('patryk', 'coltellino'); break; } } if (id === 'kevin') setTimeout(function () { if (P && P.f[e.i] && P.f[e.i].st === 'speciale') S('sniff'); }, 430); if (id === 'arbi') { dice(e.i, FRASI.arbi.spiego, 1600); if (!SB.suoni.voce('arbi', 'speciale')) SB.suoni.borbotta(id, 1.0); } else if (id === 'cappels') { dice(e.i, FRASI.cappels.specialeInizio, 2400); if (!SB.suoni.voce('cappels', 'speciale')) SB.suoni.borbotta(id, 0.8); } else if (!e.copia) grandeMossa(L[id].scambio ? L[id].avanti : L[id].speciale, e.i); if (id === 'johan') { S('monta'); SB.suoni.voce('johan', 'drone'); } if (id === 'lorenza') SB.suoni.voce('lorenza', 'quante'); if (id === 'genos') SB.suoni.voce('genos', 'speciale'); if (id === 'ricky') { dice(e.i, FRASI.ricky.speciale, 2000); SB.suoni.voce('ricky', 'speciale'); } if (id === 'patryk') { S('sorso'); dice(e.i, FRASI.patryk.cicchetto, 1900); SB.suoni.voce('patryk', 'speciale'); } if (id === 'emma' && !SB.suoni.voce('emma', 'speciale')) S('soffio'); if (id === 'peter') { setTimeout(function () { if (P && P.f[e.i].st === 'speciale') dice(e.i, FRASI.peter.kalash, 2300); }, 350); SB.suoni.voce('peter', 'speciale'); } break;
      case 'frase': dice(e.i, FRASI[id][e.quale], 2700); if (!SB.suoni.voce(id, e.quale)) SB.suoni.borbotta(id, 0.7); break;
      case 'confuso': S('confuso'); scritta(e.x, 2.3, 'Confuso: non può attaccare!', 'grosso'); break;
      case 'ulti': grandeMossa(L[id].ultimate, e.i, true); if (id === 'arbi' || id === 'kevin' || id === 'victor') SB.suoni.voce(id, 'ulti'); if (id === 'kiai') { dice(e.i, FRASI.kiai.ulti, 1500); SB.suoni.voce('kiai', 'ulti'); setTimeout(function () { S('morso'); }, 750); } if (id === 'etapo') { S('segnoE'); SB.suoni.voce('etapo', 'ulti'); } else if (!L[id].calma) { const O = P.f[1 - e.i]; const mu = id === 'mubarak', p9 = P; scritta(O.x, 2.25, 'Para subito!', 'grosso'); if (mu) setTimeout(function () { if (P === p9 && stato === 'lotta' && !O.salvo && F.st === 'ulti' && F.n === 0) scritta(O.x, 2.25, 'Para subito!', 'grosso'); }, 650); if (O.i === io) { const b = $('[data-tasto=para]'); b.classList.add('ora'); setTimeout(function () { b.classList.remove('ora'); }, mu ? 1300 : 1000); } } if (id === 'kiai') { const O = P.f[1 - e.i]; scritta(O.x, 2.25, 'Calcio o finale di combo!', 'grosso'); if (O.i === io) ['calcio', 'colpo'].forEach(function (k) { const b = $('[data-tasto=' + k + ']'); b.classList.add('ora'); setTimeout(function () { b.classList.remove('ora'); }, 1100); }); } if (id === 'cappels' || id === 'victor') { const O = P.f[1 - e.i]; scritta(O.x, 2.25, 'Fermalo con un calcio!', 'grosso'); if (O.i === io) { const b = $('[data-tasto=calcio]'); b.classList.add('ora'); setTimeout(function () { b.classList.remove('ora'); }, 1450); } } if (id === 'herzeg') { if (SB.suoni.voce('herzeg', 'ulti')) setTimeout(function () { S('motore'); }, 550); else S('motore'); setTimeout(function () { S('sgommata'); }, 1000); } if (id === 'johan') { dice(e.i, FRASI.johan.ulti, 2600); SB.suoni.voce('johan', 'ulti'); } if (id === 'genos') { S('onda'); if (SB.suoni.voce('genos', 'tutto')) SB.suoni.effetto('genos', 'ulti', 1, 0.7); else SB.suoni.voce('genos', 'ulti', 0.7); }      /* prima la frase, e sopra il suono di sempre */ if (id === 'emma') S('buio'); if (id === 'arbi') S('fischio'); if (id === 'patryk') S('inspira'); if (id === 'ricky') { dice(e.i, FRASI.ricky.ulti, 1900); SB.suoni.voce('ricky', 'ulti'); } if (id === 'ricky') [0.3, 0.6, 0.9, 1.2].forEach(function (q) { setTimeout(function () { S('pennellata'); }, q * 1000); }); if (id === 'cappels') { SB.suoni.panino(true); [0.4, 0.8, 1.2].forEach(function (q) { setTimeout(function () { S('morso'); }, q * 1000); }); } break;
      case 'raggione': S('raggione'); break; case 'occhi': if (!SB.suoni.effetto('johan', 'etapitron')) S('occhi'); break; case 'atterra': S('tonfo'); break;
      case 'botta': S('portiera'); break; case 'scaricato': S('sgommata'); break; case 'terra': S('forte'); if (P.f[e.i].spazzato && P.f[e.i].vita > 0) scritta(e.x, 1.1, 'A terra! Colpiscilo', 'giallo'); break;
      case 'potenzia': if (e.tipo === 'jackpot' || e.tipo === 'vincita' || e.tipo === 'sfortuna') { const j = e.tipo === 'jackpot', p = e.tipo === 'sfortuna'; S(j ? 'jackpotV' : p ? 'confuso' : 'cassaV'); scritta(F.x, 2.55, j ? 'JACKPOT!' : p ? 'Hai perso tutto!' : 'Hai vinto!', p ? 'rosso' : 'grosso'); setTimeout(function () { scritta(F.x, 2.15, j ? 'Tutto a 20!' : p ? '-5 a tutto, niente parata' : '+4 Forza, Velocità e Carisma', p ? 'rosso' : 'giallo'); }, 380); if (j) { blocco = Math.max(blocco, 0.1); if (navigator.vibrate) try { navigator.vibrate([60, 40, 60, 40, 160]); } catch (x) {} } break; } S('potenzia'); if (e.tipo === 'polvere') SB.suoni.voce('kevin', 'speciale'); if (e.tipo === 'festa') { const q = M.FESTA[e.q]; dice(e.i, q[1] + '!', 1900); } scritta(F.x, 2.1, e.tipo === 'festa' ? '+6 ' + { vel: 'Velocità', forza: 'Forza', mana: 'Mana', res: 'Resistenza', car: 'Carisma' }[M.FESTA[e.q][0]] : e.tipo === 'polvere' ? 'Forza, Destrezza, Carisma e Resistenza a 20!' : e.tipo === 'panino' ? '+3 Forza, +3 Velocità' : e.tipo === 'tavolozza' ? 'Rosso, blu, verde' : e.tipo === 'furia' ? 'Tutto al massimo!' : e.tipo === 'smalto' ? 'I graffi fanno sanguinare' : '+2 Carisma, +2 Resistenza', 'giallo'); break;
      case 'girato': S('schiaffo'); break; case 'pedatone': S('schiaffo'); S('tonfo'); blocco = Math.max(blocco, 0.09); scritta(e.x, 1.5, 'Nel culo!', 'grosso'); if (navigator.vibrate) try { navigator.vibrate(60); } catch (x) {} break;
      case 'tornado': S('tornado'); break; case 'vortice': if (navigator.vibrate) try { navigator.vibrate(90); } catch (x) {} break; case 'tagliuzza': S('lama'); break;
      case 'intontito': S('confuso'); scritta(F.x, 2.3, 'Intontito!', 'giallo'); break; case 'ripreso': scritta(F.x, 2.1, 'Si è ripreso', ''); break;
      case 'braccioC': S('caricaB'); break; case 'braccioF': S('laserB'); break; case 'fiammata': S('fiammata'); break; case 'raffica': if (e.k === 0) bocca = SB.suoni.sparo('peter'); if (!bocca) S('mitra'); break; case 'ragnatela': S('ragnatela'); break; case 'frustata': S('frusta'); break; case 'strappo': S('strappo'); break;
      case 'strofa': { const p = P, Z = SB.STROFE[e.rima ? 'rima' : 'stonata'], muto = !SB.suoni.voce('kiai', e.rima ? 'rima' : 'stonata', 0.2); let k = 0, finita = false;      /* le parole escono insieme alla sua voce; se lo fermano, si zittisce */
        (function segui() { if (P !== p || F.st !== 'speciale') { if (P === p && !finita) SB.suoni.basta('kiai'); return; } if (k < Z.testo.length && F.t >= Z.testo[k][0]) { dice(e.i, Z.testo[k][1], Z.testo[k][2]); if (muto) SB.suoni.borbotta(id, 0.5); k++; } if (F.t > Z.fine - 0.35 && !finita) { finita = true; if (!e.rima) scritta(F.x + F.lato * 0.9, 2.85, 'Rima sbagliata', 'grosso'); } setTimeout(segui, 40); })(); break; }
      case 'barra': S('ritmo'); S(e.rima ? 'tempo' : 'sillaba'); break;
      case 'rimato': S(e.rima ? 'forte' : 'colpo'); if (e.rima) scritta(e.x, 2.2, 'Rima!', 'grosso'); break;
      case 'pallina': S('fendente'); break;
      case 'scoppio': S('pacco'); break;
      case 'finito': if (e.tipo === 'furto') scritta(F.x, 2.1, 'Soldi finiti', ''); if (e.tipo === 'jackpot' || e.tipo === 'vincita') scritta(F.x, 2.1, 'Fortuna finita', ''); if (e.tipo === 'furia') scritta(F.x, 2.1, 'Si è calmato', ''); if (e.tipo === 'festa') scritta(F.x, 2.1, 'Festa finita', ''); if (e.tipo === 'panino') SB.suoni.panino(false); break;
      case 'ritmo': if (e.n < 4) S('ritmo'); break;
      case 'carico': if (e.i === io) S('carico'); break;
      case 'guizzo': S('guizzo'); break; case 'salto': S('salto'); if (id === 'peter') SB.suoni.grido('peter', 'salto'); break; case 'atterrato': S('atterrato'); break; case 'tuffo': S('tuffo'); scritta(4, 2.2, 'Fradicio', ''); break;
      case 'umiliabile': { if (REG && !RE) { REG.fine = REG.i.length; REG.dopo = P.round; } const mio = modo === 4 ? e.i === O.io : modo !== 2 ? e.i === 0 : -1; SB.suoni.taci(); $('#fumetti').innerHTML = ''; $('#mossa').classList.remove('via'); S('ko'); rallenta = 0.5; SB.suoni.panino(false); grande('Umilialo!', mio === -1 ? P.f[e.i].base.nome + ': premi Ultimate' : mio ? SB.UMILIAZIONI[id + '2'] ? 'Ne ha due: scegli un tasto Umilia' : 'Premi Umilia, hai 3 secondi' : 'Preparati al peggio', 2600); if (navigator.vibrate) try { navigator.vibrate([60, 60, 120]); } catch (x) {} break; }
      case 'umiliazione': $('#grande').classList.remove('via'); S('potenzia'); grandeMossa(P.um && P.um.id === 'cappels2' && SB.vista.maniNude(e.i) ? 'Cortina fumogena' : SB.UMILIAZIONI[P.um ? P.um.id : id].nome, e.i, true); break;
      case 'scena': if (e.che === 'getto' && F.id === 'genos') SB.suoni.effetto('genos', 'sollievo', 1);      /* il sollievo di Genos, che continua sotto le urla */
        if (e.che === 'ue') { const O = P.f[1 - e.i]; ueN++; const c0 = P.um && P.um.t > 5.8 && P.um.t < 8.3; S('ue', c0 ? 100 + ueN % 6 : ueN); if (c0) break;      /* mentre Genos parla il pianto resta sotto */ { const c = P.um && P.um.t < 5.7, tu = P.um ? Math.max(0, P.um.t - 8.6) : 0; scritta(O.x + P.um.lato * tu * 1.6 + (ueN % 2 ? 1 : -1) * (c ? 0.2 : 0.3), c ? 0.86 : 1.05, 'Uè!', 'grosso'); } break; } if (e.che === 'mamma') { const O = P.f[1 - e.i]; ueN++; S('ue', ueN); scritta(O.x, 1.15, 'Mammaaa!', 'grosso'); break; }
        if (e.che === 'offre') { SB.suoni.voce('patryk', 'speciale'); break; } if (e.che === 'glu') { S('gluG', P.um.k - 1); S('tiraM', P.um.k - 1); break; } if (e.che === 'hic') { S('hicP', ['emma', 'lorenza'].indexOf(P.f[1 - e.i].id) >= 0 ? 1 : 0); scritta(P.um.e, 2.15, 'Hic!', 'grosso'); break; }
        if (e.che === 'salvezza' || e.che === 'muori') { if (!SB.suoni.voce('herzeg', e.che)) SB.suoni.borbotta('herzeg', e.che === 'muori' ? 0.7 : 1.3); break; } if (/D$/.test(e.che) && P.um && P.um.id === 'herzeg2') { S({ mappaD: 'soffio', rotolaD: 'dadoR', unoD: 'dadoUno', inciampaD: 'tonfetto', schiacciaD: 'evBotto', cartaD: 'pat', strappaD: 'cartaS' }[e.che]); if (e.che === 'schiacciaD' && navigator.vibrate) try { navigator.vibrate(90); } catch (x) {} break; }
        if (e.che === 'inchinati') { SB.suoni.voce('johan', 'martello'); break; } if (e.che === 'martello') { S('martelloL'); S('mattoni'); scritta(P.um.e, 1.7, 'Crash!', 'grosso'); if (navigator.vibrate) try { navigator.vibrate(60); } catch (x) {} break; }
        if (e.che === 'fastidio') { SB.suoni.voce('kiai', 'fastidio'); break; }
        if (e.che === 'tiraM' || e.che === 'piange') { const O = P.f[1 - e.i], lei = ['emma', 'lorenza'].indexOf(O.id) >= 0, k = P.um.k; if (e.che === 'tiraM') { S('tiraM', k - 1); if (!lei) scritta(O.x, 1.95, ['Ahi!', 'Ahia!', 'AHIAAA!'][k - 2] || 'Ahi!', 'grosso'); } else { S('pianto', lei ? k + 100 : k); scritta(O.x + P.um.lato * Math.max(0, P.um.t - 5.75) * 1.7, 1.9, 'Buaaah!', 'grosso'); } break; }
        if (e.che === 'puzza') { SB.suoni.voce('genos', 'mamma'); break; }
        if (e.che === 'urla') { SB.suoni.voce('genos', ['emma', 'lorenza'].indexOf(P.f[1 - e.i].id) >= 0 ? 'urlof' : 'urlom'); break; }      // a urlare e' chi si scioglie: i maschi un'ottava sotto
        if (e.che === 'voce') { SB.suoni.voce(id, id === 'emma' ? 'calcio' : 'mille'); break; } if (P.um && P.um.id === 'cappels2' && SB.vista.maniNude(e.i) && e.che !== 'decolla') { const f9 = { tira: 'spinaV', espira: 'fumogenoV', tiretto: 'tasto' }[e.che]; if (f9) S(f9); break; } if (e.che === 'canzone') { SB.suoni.voce('etapo', 'fedele'); break; } S({ evocaM: 'buio', maniO: 'ombraM', agguanta: 'afferraM', strattoneO: 'strattoneM', chiudeO: 'chiudeM', scarpaO: 'scarpaM', polvereO: 'fendente', svuotaV: 'bancV', cassaV: 'cassaV', scriveV: 'scriveV', attaccaV: 'pacca9', zittoV: 'zittoV', puntaV: 'puntaV', sgonfia: 'sgonfiaP', stella: 'campanelli', cin: 'sorso', fischiaL: 'fischiaL', giralo: 'schiaffo', schioccoM: 'schioccoM', corre: 'fuga', getto: 'getto', scioglie: 'sfrigola', monta: 'monta', carica: 'caricaL', spara: 'cannoneL', cenere: 'cenereL', smonta: 'manciata', infilza: 'infilza', alza: 'alza', pianta: 'piantaL', braghe: 'braghe', ride: 'risata', scappa: 'fuga', basta: 'cenereL', pennella: 'pennellata', piedistallo: 'pietraU', piccione: 'ali', splat: 'splat', salone: 'salone', tadaa: 'tadaa', soffia: 'soffio', sviene: 'sviene', crollo: 'tonfo', bocca: 'boccaA', risucchio: 'risucchio', gnam: 'gnam', mastica: 'mastica', rutto: 'rutto', sputa: 'sputa', pesta: 'pesta', pat: 'pat', pannello: 'tonfo', mitraglia: 'mitragliata', foto: 'fotoU', asse: 'legno', spoglia: 'ferraglia', lega: 'ferraglia', cassonetto: 'ruote', lancio: 'schiaffo', coperchio: 'coperchio', zebedei: 'zebedeiE', tira: 'tiraC', espira: 'espiraC', decolla: 'voloC', tiretto: 'tirettoC', sbuffo: 'soffio', scansiona: 'scanV', copia: 'copiaV', botta: 'infilza', tv: 'tvV', aspira: 'risucchio', accende: 'accendeV', dentro: 'dentroV', bomba: 'boatoV', centrifuga: 'centriV', fuoco: 'fuocoV', pietra: 'pietraU', anni: 'anniV', fuori: 'fuoriV', sguardo: 'segnoE', inginocchia: 'tonfo', grazia: 'evocaE', ricci: 'ricciE', felpa: 'ricciE', illumina: 'onnisc', ascende: 'ascendeE', arma: 'colonnaE', afferra: 'asciaE', orologio: 'caricaG', indietro: 'indietro', piccolo: 'sparisce', plop: 'tonfetto', ciuccio: 'ciuccio' }[e.che]); if (['zebedei', 'infilza', 'pianta', 'spara', 'braghe', 'pesta', 'gnam', 'crollo', 'coperchio'].indexOf(e.che) >= 0 && navigator.vibrate) try { navigator.vibrate(70); } catch (x) {} break;
      case 'umiliato': umiliato = e.v; S('ko'); grande('Umiliazione letale', '', 1000); break;
      case 'ko': if (REG && !RE && REG.dopo !== P.round) REG.fine = REG.i.length; SB.suoni.taci(); $('#fumetti').innerHTML = ''; $('#mossa').classList.remove('via'); S('ko'); rallenta = 1.1; grande('KO', '', 1500); SB.suoni.panino(false); break;
      case 'tempo': if (REG && !RE) REG.fine = REG.i.length; grande('Tempo!', e.v < 0 ? 'Pari, si rifà' : P.f[e.v].base.nome + ' ha più vita', 1800); SB.suoni.panino(false); break;
      case 'vince': if (id === 'genos') { vintoGenos(F); break; } dice(e.i, FRASI[id].vince, (F.base.vittoria || 2.6) * 1000); if (!SB.suoni.voce(id, 'vince')) SB.suoni.borbotta(id, 0.6); break;
      case 'finita': { const v = e.v; if (RE) break; guadagno = null; replay(function () { fine(v); }); break; }
      case 'attento': S('evAttento'); if (e.tipo === 'cade' && (e.arena === 0 || e.arena === 5)) setTimeout(function () { S('evFischia'); }, 1450); $('#allarme').textContent = e.nome; { const k9 = document.createElement('small'); k9.textContent = e.tipo === 'cade' ? 'Spostati!' : 'Salta!'; $('#allarme').appendChild(k9); } $('#allarme').classList.remove('via'); void $('#allarme').offsetWidth; $('#allarme').classList.add('via'); break;
      case 'botto': S(['evBotto', 'evStella', '', '', '', 'evBoccale', 'divino', 'ombraM'][e.arena]); if (navigator.vibrate) try { navigator.vibrate(40); } catch (x) {} break;
      case 'rotola': S(e.arena === 4 ? 'evBasso' : 'evRotola'); break;
      case 'investito': S('forte'); blocco = Math.max(blocco, 0.05); SB.suoni.verso(id); break;
      case 'danno': if (modo === 5 && e.i === 1) contaDanno(e); break;
    }
  }
  function grandeMossa(t, i, ulti) { const n = $('#mossa'); n.textContent = t; n.className = (i ? 'destra ' : 'sinistra ') + (ulti ? 'ulti ' : ''); void n.offsetWidth; n.classList.add('via'); }
  function fine(v) { SB.suoni.scarica(); const g9 = premia(v); if (modo === 3 && esitoTorneo(v)) return; $('#guadagno').hidden = !g9; if (g9) $('#guadagno').textContent = '+' + g9 + ' monete. Ne hai ' + monete(); $('#rivedi').hidden = !REG || !REG.fine; $('#ancora').disabled = false; $('#ancora').textContent = modo === 3 ? 'Riprova l\'incontro' : 'Rivincita'; $('#cambia').hidden = modo === 3; $('#casa').textContent = modo === 4 ? 'Torna in sala' : 'Menù'; const V = P.f[v]; $('#ritrattoFine').src = abito[v] ? ritr(V.id, abito[v]) : SB.ritratti[V.id + (V.shot || '')]; $('#chiVince').textContent = V.base.nome; $('#comeVince').textContent = 'vince ' + P.vinti[v] + ' a ' + P.vinti[1 - v] + (modo !== 2 ? (v === io ? '. Bravo!' : '. Riprova.') : ''); SB.suoni.musica(false); SB.suoni.panino(false); mostra('fine'); if (O && O.riv && O.riv[1 - O.io]) seRivincita(); }

  // ---------- misure e ciclo ----------
  function misura() { if (RE) { misuraReplay(); return; } if (inVetrina) { const p = $('#' + inVetrina), q = inVetrina === 'palco' ? $('#fianco') : { offsetWidth: 0 }, a = Math.max(1, p.clientWidth); SB.vista.vetrina.misura(a, Math.max(1, p.clientHeight), Math.min(2.5, Math.max(1.5, window.devicePixelRatio || 1)), (a - q.offsetWidth) / 2 / a); return; } const s = $('#scena'), w = Math.max(1, s.clientWidth), h = Math.max(1, s.clientHeight); SB.vista.misura(w, h, dpr); }
  addEventListener('resize', function () { misura(); setTimeout(misura, 250); });
  let lenti = 0, conta = 0;
  let didaT = '', didaA = '', inFilm = false, filmN = 0, filmT = 0;
  function ciclo(ora) {
    requestAnimationFrame(ciclo); const vero = Math.min(0.1, (ora - ultimo) / 1000 || 0.016); ultimo = ora;
    if (inVetrina) { SB.vista.vetrina.disegna(vero, !calmo); return; } if (SENZA_TELA.indexOf(stato) >= 0) { SB.vista.vetrina.avanti(6); return; }
    if (stato === 'replay' && RE) { cicloReplay(vero); return; }
    if (stato !== 'lotta' || !P || ferma) return;
    // se il telefono fatica si abbassa la risoluzione
    if (inFilm) { filmN++; if (filmN > 10) filmT += Math.min(0.2, vero); if (filmN >= 34) { const m9 = filmT / 24; filmN = 10; filmT = 0; if (m9 > 0.036) { if (!SB.vista.filmLeggero) SB.vista.filmLeggero = 1; else if (dpr > 1) { dpr = Math.max(1, dpr - 0.35); misura(); } else if (SB.schermo.attivo) { SB.schermo.semplice(); misura(); } } } /* telefono lento: la ripresa si alleggerisce un gradino alla volta, ma non si spegne mai */ } else { filmN = filmT = 0; conta++; if (vero > 0.0215) lenti++; } if (conta >= (O ? 24 : 45)) { /* online un telefono lento frena anche l'altro: si alleggerisce prima */ if (lenti > (O ? 9 : 18)) { if (SB.vista.leggera()) { /* prima le ombre piu' leggere */ } else if (dpr > 1) { dpr = Math.max(1, dpr - 0.35); misura(); } else if (SB.schermo.attivo) { SB.schermo.semplice(); misura(); } } conta = lenti = 0; }
    avanza(vero);
  }
  function avanza(dt) {
    if (modo !== 4) { const b = SB.suoni.battito(); if (b) { P.quarto = b.quarto; P.scarto = P.t - b.n * b.quarto; } }      // il tempo del gioco segue la canzone
    if (blocco > 0) { blocco -= dt; if (O && modo === 4) spedisci(); dipingi(0); barre(); return; }
    let k = 1; if (rallenta > 0) { rallenta -= dt; k = 0.35; } if (O && modo === 4 && O.avanti > 0.7) k *= 1 - Math.min(0.08, O.avanti * 0.025); resto += dt * k; let n = 0;
    while (resto >= M.DT && n < 6 && stato === 'lotta') { if (O && modo === 4 && !tocco()) { resto = Math.min(resto, M.DT * 4); break; } resto -= M.DT; n++; if (P.fase === 'lotta') P.durata = (P.durata || 0) + M.DT; cose().forEach(function (F) { F.xp = F.x; F.yp = F.y || 0; }); { const I0 = SB.prova.auto ? SB.prova.auto(P) : consuma(0), I1 = modo === 5 ? M.NIENTE : modo === 1 || modo === 3 ? cervello(P, 1) : consuma(1); segna(I0, I1); M.passo(P, I0, I1); } if (O && modo === 4) pareggia(); const ev = P.ev; P.ev = []; if (modo === 5) guardaMossa(); ev.forEach(evento); if (blocco > 0) break; }
    if (O && modo === 4) spedisci(); if (n >= 6) resto = 0; if (stato !== 'lotta') return; dipingi(dt * k); barre();
  }
  // il motore va a passi fissi, lo schermo no: si disegna la posizione giusta tra un passo e l'altro, cosi' niente tremolii
  function cose() { const L = P.f.concat(P.onde, P.bombe || []); if (P.cugino) L.push(P.cugino); if (P.zio) L.push(P.zio); return L; }
  function dipingi(dt) {
    const a = Math.max(0, Math.min(1, resto / M.DT)), L = cose(), v = L.map(function (F) { return [F.x, F.y]; });
    L.forEach(function (F) { if (F.xp === undefined || Math.abs(F.x - F.xp) > 0.45) return; F.x = F.xp + (F.x - F.xp) * a; if (F.y !== undefined) F.y = F.yp + (F.y - F.yp) * a; });
    SB.vista.disegna(P, dt); if (inFilm !== SB.vista.film) { inFilm = SB.vista.film; $('#scena').classList.toggle('film', inFilm); } { const d = SB.vista.dida; if (didaT !== d.t) { didaT = d.t; $('#didasca').textContent = d.t; $('#didasca').hidden = !d.t; } if (didaA !== d.a) { didaA = d.a; $('#anni').textContent = d.a; $('#anni').hidden = !d.a; } } L.forEach(function (F, i) { F.x = v[i][0]; F.y = v[i][1]; });
  }
  // ---------- monete, shop e costumi ----------
  let umiliato = -1, guadagno = null;
  const monete = function () { return (memoria.leggi('monete') || {}).n || 0; }, comprato = function (id) { return !!((memoria.leggi('armadio') || {})[id]); };
  const indosso = function (id) { return comprato(id) ? abitoBuono(id, (memoria.leggi('indosso') || {})[id]) : ''; };
  function indossa(id, k) { const q = memoria.leggi('indosso') || {}; q[id] = k; memoria.scrivi('indosso', q); }
  function incassaMonete(n) { memoria.scrivi('monete', { n: monete() + n }); }
  // contro il computer 30, 50 o 80 secondo la bravura, nel Torneo secondo la difficolta' (GRADI), online 60, umiliazione 20 in piu'. In due sullo stesso PC niente
  function premia(v) { if (guadagno !== null) return guadagno; const mio = modo === 4 ? O && O.io : 0, si = v === mio; if (modo === 2 || modo === 5 || modo === 4 && !O) return guadagno = 0; let n = si ? modo === 1 ? [30, 50, 80][bravura] : modo === 3 ? T && T.n === 5 ? grado().finale : grado().vinta : 60 : modo === 4 ? 25 : modo === 3 ? grado().persa : 10; if (si && umiliato === mio) n += 20; incassaMonete(n); return guadagno = n; }
  // la skin sulla pedana gira in 3D come nella scelta del lottatore; "lato" 1 fa vedere l'originale per confrontarli
  let esposto = '', lato = 0;
  function mettiEspo(recita) {
    const id = esposto, q = COSTUMI[id], ab = lato ? '' : q.k, V9 = SB.vista.vetrina, p = $('#espo'), n = Object.keys(COSTUMI), i = n.indexOf(id);
    const f = function () { p.classList.remove('attesa'); SB.vista.vesti(0, id, ab); V9.metti(id, q.rara === 'Epica' ? '#b06cff' : '#ffb52e', 0, recita); };
    $('#espFoto').src = ritr(id, ab); if (V9.chiama) { p.classList.add('attesa'); V9.chiama(id, ab, f); const v = [n[(i + 1) % n.length], n[(i + n.length - 1) % n.length]]; V9.allestisci([[id, lato ? q.k : '']].concat(v.map(function (x) { return [x, COSTUMI[x].k]; }))); } else f();
  }
  function espone(id, o) { const nuovo = id !== esposto; if (!nuovo && o === lato) { SB.vista.vetrina.recita(1); return; } esposto = id; lato = o; SB.suoni.fai('tasto'); shop(); const p = $('#espo'); p.classList.remove('cambio', 'preso'); void p.offsetWidth; p.classList.add('cambio'); mettiEspo(nuovo); }
  function shop() {
    const n = Object.keys(COSTUMI); if (!esposto) { esposto = n.filter(function (id) { return !comprato(id); }).pop() || n[0]; lato = 0; }
    const id = esposto, q = COSTUMI[id], ha = comprato(id), su = indosso(id) === q.k, manca = q.prezzo - monete(), s = document.querySelector('[data-nome=shop]'), g = $('#merce'), scorre = g.scrollLeft, c = $('#espCompra'), d = $('#espDati');
    s.classList.remove('epica', 'leggendaria'); s.classList.add(q.rara.toLowerCase()); $('#borsa').textContent = monete(); $('#espRara').textContent = q.rara; d.querySelector('small').textContent = 'Skin per ' + L[id].nome + (chiuso(id) ? ', da sbloccare nel ' + delBoss(id).nome : ''); d.querySelector('h3').textContent = lato ? L[id].nome : q.nome; d.querySelector('p').textContent = lato ? 'Il suo aspetto di sempre.' : q.testo;
    document.querySelectorAll('#espLato button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.o === lato); });
    c.className = ha ? su ? 'togli' : 'ha' : ''; c.disabled = !ha && manca > 0; c.style.setProperty('--p', Math.round(100 * Math.min(1, monete() / q.prezzo)) + '%'); c.querySelector('b').textContent = ha ? su ? 'Togli' : 'Indossa' : manca > 0 ? 'Ti mancano ' + manca + ' monete' : 'Compra'; c.querySelector('span').textContent = q.prezzo;
    g.innerHTML = ''; n.forEach(function (k) { const w = COSTUMI[k], b = document.createElement('button'), mio = comprato(k), in9 = mio && indosso(k) === w.k; b.className = 'pezzo ' + w.rara.toLowerCase() + (in9 ? ' su' : mio ? ' mio' : ''); b.setAttribute('aria-pressed', k === id); b.setAttribute('aria-label', w.nome + ', ' + w.rara + ', ' + (in9 ? 'indossata' : mio ? 'tua' : w.prezzo + ' monete')); b.innerHTML = '<img alt=""><span></span>'; b.querySelector('img').src = ritr(k, w.k); b.querySelector('span').innerHTML = in9 ? 'In uso' : mio ? 'Tua' : '<i></i>' + w.prezzo; b.onclick = function () { espone(k, 0); }; g.appendChild(b); });
    g.scrollLeft = scorre; if (stato !== 'shop') mostra('shop'); const x = g.children[n.indexOf(id)]; if (x.offsetLeft - g.offsetLeft < g.scrollLeft || x.offsetLeft - g.offsetLeft + x.offsetWidth > g.scrollLeft + g.clientWidth) g.scrollLeft = x.offsetLeft - g.offsetLeft - g.clientWidth / 2 + x.offsetWidth / 2;
  }
  function compra() {
    const id = esposto, q = COSTUMI[id]; if (comprato(id)) { indossa(id, indosso(id) === q.k ? '' : q.k); SB.suoni.fai('tasto'); } else { if (monete() < q.prezzo) return; incassaMonete(-q.prezzo); const a = memoria.leggi('armadio') || {}; a[id] = q.k; memoria.scrivi('armadio', a); indossa(id, q.k); SB.suoni.fai('moneta'); if (lato) { lato = 0; mettiEspo(false); } [['#espo', 'preso'], ['#borsaRiga', 'meno']].forEach(function (x) { const e = $(x[0]); e.classList.remove('cambio', x[1]); void e.offsetWidth; e.classList.add(x[1]); }); SB.vista.vetrina.recita(1); }
    shop();
  }
  function bottega() {
    const p = $('#espo'); let da = null, x0 = 0, mosso = 0; $('#espCompra').addEventListener('click', compra); document.querySelectorAll('#espLato button').forEach(function (b) { b.addEventListener('click', function () { if (+b.dataset.o !== lato) espone(esposto, +b.dataset.o); }); });
    p.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; da = e.pointerId; x0 = e.clientX; mosso = 0; try { p.setPointerCapture(da); } catch (x) {} });
    p.addEventListener('pointermove', function (e) { if (e.pointerId !== da) return; const d = e.clientX - x0; x0 = e.clientX; mosso += Math.abs(d); if (mosso > 6) { SB.vista.vetrina.trattieni(true); SB.vista.vetrina.trascina(d * 0.013); } });
    const su = function (e) { if (e.pointerId !== da) return; da = null; SB.vista.vetrina.trattieni(false); if (e.type === 'pointerup' && mosso <= 6) SB.vista.vetrina.recita(1); }; p.addEventListener('pointerup', su); p.addEventListener('pointercancel', su);
  }

  // ---------- l'arena interviene: si puo' spegnere ----------
  const eventiSi = function () { return !((memoria.leggi('eventi') || {}).no); };
  function mostraEventi() { const s = eventiSi(); $('#evSi').setAttribute('aria-pressed', s); $('#evSi b').textContent = s ? 'Acceso' : 'Spento'; }

  // ---------- allenamento: quanto fa male ogni mossa ----------
  function azzera() { AL = { righe: [], ora: null, st: '', nome: '' }; scriviDanni(); }
  function nomeMossa(F) {
    switch (F.st) { case 'colpo': return F.lungo ? 'Colpo lungo' : 'Pugni'; case 'calcio': return 'Calcio'; case 'spazzata': return 'Calcio da abbassato'; case 'volante': return 'Attacco in salto'; case 'tiro': return 'Colpo da lontano'; case 'avanti': return F.base.avanti; case 'speciale': return F.base.speciale; case 'ulti': return F.base.ultimate; } return ''; }
  function guardaMossa() { const F = P.f[0], s = F.st; if (s === AL.st) return; const segue = (AL.st === 'colpo' || AL.st === 'calcio') && (s === 'lancetta' || s === 'nero' || (s === 'calcio' || s === 'colpo') && F.fin), n = nomeMossa(F); AL.st = s; if (n && !segue) AL.ora = { nome: n, tot: 0, colpi: 0 }; }
  function contaDanno(e) {
    if (e.quanto < 0.05) return; const q = AL.ora || (AL.ora = { nome: 'Altro', tot: 0, colpi: 0 }); q.tot += e.quanto; q.colpi++; let r = AL.righe.filter(function (x) { return x.nome === q.nome; })[0]; if (!r) { r = { nome: q.nome, max: 0 }; AL.righe.push(r); } r.tot = q.tot; r.colpi = q.colpi; r.max = Math.max(r.max, q.tot); AL.righe.sort(function (a, b) { return (b === r) - (a === r); }); AL.righe.length = Math.min(AL.righe.length, 9);
    scritta(e.x + (Math.random() - 0.5) * 0.4, P.f[1].st === 'terra' ? 0.9 : 1.9, dec(e.quanto), 'danno'); scriviDanni();
  }
  const dec = function (n) { return (Math.round(n * 10) / 10).toFixed(1).replace('.', ','); };
  function scriviDanni() { const r = AL.righe[0]; $('#danni b').textContent = r ? dec(r.tot) : '0'; $('#danniNome').textContent = r ? r.nome + (r.colpi > 1 ? ', ' + r.colpi + ' colpi' : '') : 'Colpisci il sacco'; $('#danniLista').innerHTML = ''; if (r) { const t = document.createElement('tr'); t.innerHTML = '<th>Mossa</th><th>Ultimo</th><th>Massimo</th>'; $('#danniLista').appendChild(t); } AL.righe.slice(0, 5).forEach(function (x) { const t = document.createElement('tr'); [x.nome, dec(x.tot), dec(x.max)].forEach(function (v) { const c = document.createElement('td'); c.textContent = v; t.appendChild(c); }); $('#danniLista').appendChild(t); }); }

  // ---------- replay: la partita si rigioca identica dai tasti premuti, e si guarda solo la fine ----------
  const TASTI9 = ['sx', 'dx', 'su', 'para', 'basso', 'colpo', 'parola', 'calcio', 'spec', 'mossa', 'goffo', 'ulti'];
  const maschera = function (I) { let m = 0; for (let k = 0; k < 12; k++) if (I[TASTI9[k]]) m |= 1 << k; return m; }, smaschera = function (m) { const I = {}; for (let k = 0; k < 12; k++) I[TASTI9[k]] = !!(m & (1 << k)); return I; };
  function segna(a, b) { if (!REG || RE) return; const n = REG.i.length, u = REG.q[REG.q.length - 1]; if (!u || u[1] !== P.quarto || u[2] !== P.scarto) REG.q.push([n, P.quarto, P.scarto]); REG.i.push(maschera(a) | maschera(b) << 12 | (P.salta ? 1 << 24 : 0)); }
  function replay(dopo) {
    if (!REG || !REG.fine || REG.i.length < 60) { dopo(); return; } SB.suoni.taci(); SB.suoni.musica(false); SB.suoni.panino(false); $('#fumetti').innerHTML = '';
    RE = { vera: P, dopo: function () { const v = RE.vera; chiudiReplay(); P = v; dopo(); }, blob: null }; mostra('replay'); misuraReplay(); riparti();
  }
  function riparti() {
    const R = REG; if (RE.rec) { try { RE.rec.onstop = null; RE.rec.stop(); } catch (x) {} RE.rec = null; } SB.suoni.taci(); $('#rFine').hidden = true; $('#rAvanti').textContent = 'Salta'; $('#fumetti').innerHTML = ''; $('#grande').classList.remove('via');
    [0, 1].forEach(function (i) { SB.vista.vesti(i, i ? R.b : R.a, R.ab[i]); }); SB.vista.prepara(R.a, R.b); P = M.crea(R.a, R.b, R.arena, R.seme, R.boss, R.da); P.eventi = R.ev; RE.P = P;
    Object.assign(RE, { n: 0, qn: 0, da: Math.max(0, R.fine - 210), a: Math.min(R.i.length, R.fine + 80), fase: 'corre', t: 0, scritta: 0 }); SB.vista.senzaFilm = true; resto = blocco = rallenta = 0;
  }
  function passoReplay(muto9) {
    const R = REG, m = R.i[RE.n]; while (RE.qn < R.q.length && R.q[RE.qn][0] <= RE.n) { P.quarto = R.q[RE.qn][1]; P.scarto = R.q[RE.qn][2]; RE.qn++; } if (m & (1 << 24)) P.salta = true;
    M.passo(P, smaschera(m & 4095), smaschera(m >> 12 & 4095)); if (R.online) liscia(P, new Set(), 7); RE.n++; const ev = P.ev; P.ev = [];
    ev.forEach(function (e) { if (muto9) { if (e.e === 'round') SB.vista.evento(e, P); return; } if (e.e === 'umiliabile') { SB.suoni.fai('ko'); return; } if (['round', 'via', 'vince', 'finita', 'attento', 'umiliazione', 'tempo'].indexOf(e.e) >= 0) return; evento(e); }); blocco = rallenta = 0;
  }
  function cicloReplay(dt) {
    const R = REG;
    if (RE.fase === 'corre') { const t0 = performance.now(); while (RE.n < RE.da && performance.now() - t0 < 24) passoReplay(true); if (RE.n < RE.da) return; P.f.forEach(function (F) { F.xp = F.x; F.yp = F.y; }); SB.vista.muta = true; for (let i = 0; i < 26; i++) SB.vista.disegna(P, 0.05); SB.vista.muta = false; RE.fase = 'va'; registra(); }
    if (RE.fase === 'fermo') return;
    const q = RE.n - R.fine, k = q < -24 ? 1 : q < 16 ? 0.22 : 0.6; resto += Math.min(dt, 0.05) * k; let g = 0; while (resto >= M.DT && RE.n < RE.a && g++ < 5) { resto -= M.DT; cose().forEach(function (F) { F.xp = F.x; F.yp = F.y || 0; }); passoReplay(false); }
    RE.t += dt; if (q >= 0) RE.scritta += dt; dipingi(Math.min(dt, 0.05) * k); componi(k < 0.5);
    if (RE.n >= RE.a) { RE.fase = 'fermo'; resto = 0; if (RE.rec) { const r = RE.rec; setTimeout(function () { try { r.stop(); } catch (x) {} }, 250); } $('#rFine').hidden = false; $('#rAvanti').textContent = 'Avanti'; $('#rAvanti').focus({ preventScroll: true }); }
  }
  // il video ha la forma dello schermo, 720 pixel di larghezza, col logo e i nomi disegnati sopra
  function misuraReplay() { const s = $('#rScena'), w = Math.max(1, s.clientWidth), h = Math.max(1, s.clientHeight), c = $('#rTela'); if (RE && RE.rec && RE.rec.state === 'recording' && c.width > 1) return; const L2 = w > h ? 1280 : 720, z = L2 / w; c.width = Math.round(w * z / 2) * 2; c.height = Math.min(1600, Math.round(h * z / 2) * 2); SB.vista.misura(w, h, Math.min(dpr, z)); }
  let logoR = null;
  function componi(lento) {
    const c = $('#rTela'), g = c.getContext('2d'), W = c.width, H = c.height, u = Math.min(W, H) / 720, V = REG; g.drawImage($('#tela'), 0, 0, W, H);
    if (!logoR) { logoR = new Image(); logoR.src = SB.logo; } const f = function (px) { return Math.round(px * u) + 'px Anton, "Arial Narrow", sans-serif'; };
    const gr = g.createLinearGradient(0, 0, 0, 190 * u); gr.addColorStop(0, 'rgba(11,8,18,.8)'); gr.addColorStop(1, 'rgba(11,8,18,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 190 * u);
    if (logoR.complete && logoR.naturalWidth) { const lw = 230 * u, lh = lw * logoR.naturalHeight / logoR.naturalWidth; g.drawImage(logoR, (W - lw) / 2, 22 * u, lw, lh); }
    g.textBaseline = 'alphabetic'; g.shadowColor = '#000'; g.shadowBlur = 8 * u; g.font = f(38); g.fillStyle = '#ffbe14'; g.textAlign = 'left'; g.fillText(L[V.a].nome.toUpperCase(), 26 * u, 66 * u, W / 2 - 150 * u); g.textAlign = 'right'; g.fillText(L[V.b].nome.toUpperCase(), W - 26 * u, 66 * u, W / 2 - 150 * u);
    if (lento || RE.t % 1 < 0.6) { g.textAlign = 'left'; g.font = f(26); g.fillStyle = '#ff4a3a'; g.beginPath(); g.arc(36 * u, 98 * u, 8 * u, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText(lento ? 'RALLENTATORE' : 'REPLAY', 54 * u, 107 * u); }
    if (RE.scritta > 0.5) { const k = Math.min(1, (RE.scritta - 0.5) / 0.18); g.save(); g.globalAlpha = k; g.translate(W / 2, H * (W > H ? 0.6 : 0.36)); g.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); g.transform(1, 0, -0.14, 1, 0, 0); g.textAlign = 'center'; g.font = f(190); g.lineWidth = 12 * u; g.strokeStyle = '#140a20'; g.strokeText('KO', 0, 0); g.fillStyle = '#ffbe14'; g.fillText('KO', 0, 0); g.restore(); }
    g.shadowBlur = 0;
  }
  function registra() {
    RE.blob = null; $('#rSalva').hidden = true; const c = $('#rTela'); if (!window.MediaRecorder || !c.captureStream) { $('#rNota').textContent = 'Questo browser non sa salvare il video: usa la registrazione dello schermo.'; return; }
    try {
      const tipo = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0], s = c.captureStream(30), a = SB.suoni.flusso(), giu = []; if (a) s.addTrack(a);
      const r = RE.rec = new MediaRecorder(s, tipo ? { mimeType: tipo, videoBitsPerSecond: 7000000 } : {}), mio = RE; r.ondataavailable = function (e) { if (e.data && e.data.size) giu.push(e.data); }; r.onstop = function () { s.getVideoTracks().forEach(function (t) { t.stop(); }); if (RE !== mio || !giu.length) return; const t = (r.mimeType || tipo || 'video/mp4').split(';')[0]; RE.blob = new Blob(giu, { type: t }); $('#rSalva').hidden = false; $('#rNota').textContent = ''; }; r.start(500); $('#rNota').textContent = 'Preparo il video…';
    } catch (x) { RE.rec = null; $('#rNota').textContent = 'Questo browser non sa salvare il video: usa la registrazione dello schermo.'; }
  }
  let salvaQui = null; if (window.claude && window.claude.use) window.claude.use('downloads').then(function (d) { salvaQui = d; }, function () {});
  function salvaVideo() {
    if (!RE || !RE.blob) return; const b = RE.blob, nome = 'etapic-' + REG.a + '-contro-' + REG.b + (/mp4/.test(b.type) ? '.mp4' : '.webm'); let f = null; try { f = new File([b], nome, { type: b.type }); } catch (x) {}
    const scarica = function () { if (salvaQui) { salvaQui.save({ filename: nome, data: b }).then(function () { $('#rNota').textContent = 'Video salvato.'; }, function () { $('#rNota').textContent = 'Non sono riuscito a salvarlo da qui. Dal sito del gioco funziona.'; }); return; } const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); $('#rNota').textContent = 'Video salvato nei download.'; };
    if (f && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) navigator.share({ files: [f] }).catch(function (e) { if (e && e.name !== 'AbortError') scarica(); }); else scarica();
  }
  function chiudiReplay() { const q = RE; if (!q) return; RE = null; if (q.rec) { try { q.rec.onstop = null; if (q.rec.state !== 'inactive') q.rec.stop(); } catch (x) {} } if (P === q.P) P = q.vera; SB.vista.senzaFilm = false; SB.vista.muta = false; resto = blocco = rallenta = 0; SB.suoni.taci(); $('#fumetti').innerHTML = ''; $('#grande').classList.remove('via'); $('#mossa').classList.remove('via'); misura(); }

  function pausa() { if (stato !== 'lotta' || ferma) return; if (O) SB.rete.manda({ t: 'pausa', si: true }); ferma = true; presi.concat(premuti).forEach(function (s) { s.clear(); }); dita.clear(); rinfresca(); SB.suoni.ferma(); $('#pausa').hidden = false; }
  function riprendi() { if (O) SB.rete.manda({ t: 'pausa', si: false }); $('#pausa').hidden = true; ferma = false; ultimo = performance.now(); SB.suoni.riprendi(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (stato === 'lotta') pausa(); else SB.suoni.ferma(); } else if (!ferma) SB.suoni.riprendi(); });

  let invitato = false;
  function pulsanti() {
    const click = function (s, f) { document.querySelectorAll(s).forEach(function (b) { b.addEventListener('click', function (e) { SB.suoni.avvia(); SB.suoni.fai('tasto'); f(e, b); }); }); };
    // l'avviso all'inizio: come salvare il gioco sulla schermata Home (se e' gia' aperto da li' lo toglie index.html, prima che si veda)
    { const av = $('#salva'); if (!av.hidden) $('#start').focus({ preventScroll: true }); click('#start', function () { av.hidden = true; $('#tocca').click(); }); }
    click('#tocca', function () { SB.suoni.fai('ko'); SB.suoni.fai('potenzia'); $('.schermo[data-nome=menu]').classList.remove('chiuso'); { const k = SB.rete && new URLSearchParams(location.search).get('stanza'); if (k && !invitato) { invitato = true; paginaOnline(''); $('#codiceIn').value = k.slice(0, 4); if ($('#nomeIn').value.trim()) entraStanza(k); else scrivi('Scrivi il tuo nome e tocca Entra.'); return; } } const b = $('.bianco'); b.classList.remove('via'); void b.offsetWidth; b.classList.add('via'); $('#uno').focus({ preventScroll: true }); });
    click('#uno', function () { modo = 1; turno = 0; lottatori(); mostra('lottatori'); }); click('#due', function () { modo = 2; turno = 0; lottatori(); mostra('lottatori'); });
    const nuovo = difficolta;
    const tornei = function () { ['luce', 'ombre'].forEach(function (k) { const Q = TORNEI[k], b = $('#t-' + k), t = memoria.leggi(Q.mem), va = torneoBuono(t, k) && (t.n || t.prove), io9 = sbloccato(Q.boss) && !SB.tuttoAperto; b.querySelector('.foto').style.backgroundImage = 'url("' + SB.immagini[Q.arena + '-accesa'] + '")'; const im = b.querySelector('img'); im.src = SB.ritratti[Q.boss]; b.querySelector('.medie').innerHTML = GRADI.map(function (G9, i) { return medaglia(i, !medaglie(k)[i]); }).join(''); b.querySelector('u').textContent = va ? GRADI[t.diff === undefined ? 1 : t.diff].nome + (t.n === 5 ? ', riprendi dalla finale' : ', riprendi: incontro ' + (t.n + 1) + ' di 5') : io9 ? 'Boss già battuto. Rifallo quando vuoi' : 'Cinque incontri e poi il boss'; }); mostra('tornei'); };
    ['luce', 'ombre'].forEach(function (k) { click('#t-' + k, function () { torneoQ = k; const t = memoria.leggi(TORNEI[k].mem); if (torneoBuono(t, k) && (t.n || t.prove)) { T = t; tabellone(); } else nuovo(); }); }); click('#torneo', tornei); click('#difCasa', tornei); click('#torneiCasa', function () { mostra('menu'); }); click('#tabCasa', function () { mostra('menu'); }); click('#tabVai', combatti); click('#tabNuovo', nuovo); click('#finAncora', nuovo); click('#finCasa', function () { mostra('menu'); });
    click('#avantiLott', function () { if (chiuso(scelta[turno])) { const b = $('#avantiLott'); SB.suoni.fai('parata'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; } shotVisto = 0; if (modo === 5) { arena = 4; comincia(); } else if (modo === 4) { hoScelto(); } else if (modo === 3) { nuovoTorneo(scelta[0]); tabellone(); } else if (turno === 0) { turno = 1; if (scelta[1] === scelta[0]) { const L9 = liberi(); scelta[1] = L9[(L9.indexOf(scelta[0]) + 1) % L9.length]; } scheda(true); $('.schermo[data-nome=lottatori]').scrollTop = 0; } else { arene(); mostra('arene'); } });
    document.querySelectorAll('.freccia').forEach(function (b) { b.addEventListener('click', function () { SB.suoni.avvia(); gira(+b.dataset.v); }); }); palco();
    click('#indietroLott', function () { if (turno === 1) { turno = 0; shotVisto = 0; scheda(true); } else fuori(); }); click('#indietroArene', function () { mostra('lottatori'); });
    click('.livello', function (e, b) { bravura = +b.dataset.v; document.querySelectorAll('.livello').forEach(function (q) { q.setAttribute('aria-pressed', q === b); }); });
    if (SB.rete) {
      $('#online').hidden = false; click('#online', function () { if (SB.rete.dentro) salaOnline(''); else paginaOnline(''); }); click('#creaStanza', creaStanza); click('#entraStanza', function () { entraStanza($('#codiceIn').value); }); click('#onlineCasa', function () { const d = SB.rete.dentro; lascia(); SB.rete.esci(); if (d) paginaOnline(''); else mostra('menu'); }); $('#nomeIn').value = memoria.leggi('nome') || '';
      click('#siSfida', function () { const q = offerta; offerta = null; if (q) SB.rete.accetta(q.id, q.k); }); click('#noSfida', function () { const q = offerta; offerta = null; if (q) SB.rete.rifiuta(q.id, q.k); elenca(); });
      $('#codiceIn').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); entraStanza(this.value); } });
      click('#mandaLink', function () { const u = location.href.split(/[?#]/)[0] + '?stanza=' + $('#codice').textContent; if (navigator.share) navigator.share({ title: 'Ultimate Etapic Fighters', text: 'Entra nella mia sala, codice ' + $('#codice').textContent, url: u }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { scrivi('Link copiato: mandalo ai tuoi amici.'); }, function () { scrivi(u); }); else scrivi(u); });
    }
    click('#allena', function () { modo = 5; turno = 0; lottatori(); mostra('lottatori'); }); click('#azzera', azzera);
    bottega(); click('#shop', function () { esposto = ''; shop(); }); click('#shopCasa', function () { mostra('menu'); });
    click('#abitoLott', cambiaAbito);
    click('#evSi', function () { memoria.scrivi('eventi', { no: eventiSi() }); mostraEventi(); });
    click('#rAvanti', function () { if (RE) RE.dopo(); }); click('#rAncora', function () { if (RE) riparti(); }); click('#rSalva', salvaVideo); click('#rivedi', function () { replay(function () { mostra('fine'); }); });
    click('#come', function () { mostra('come'); }); click('#chiudiCome', function () { mostra('menu'); });
    click('#bPausa', pausa); click('#riprendi', riprendi); click('#esci', function () { lascia(); SB.suoni.taci(); $('#pausa').hidden = true; ferma = false; SB.suoni.riprendi(); SB.suoni.zitto(); SB.suoni.musica(false); SB.suoni.panino(false); P = null; fuori(); });
    click('#ancora', function () { if (O) rivincita(); else comincia(); }); click('#cambia', function () { if (O) { SB.rete.manda({ t: 'cambia' }); sceltaOnline(); return; } turno = 0; lottatori(); mostra('lottatori'); }); click('#casa', fuori);
    click('.audio', function () { const m = SB.suoni.muta(); document.querySelectorAll('.audio').forEach(function (b) { b.textContent = m ? 'Audio spento' : 'Audio acceso'; }); }); document.querySelectorAll('.audio').forEach(function (b) { b.textContent = SB.suoni.muto ? 'Audio spento' : 'Audio acceso'; });
  }
  // schermata iniziale: a turno si sfidano tutti contro tutti
  const COPPIE = [['kevin', 'peter'], ['peter', 'arbi'], ['genos', 'peter'], ['genos', 'herzeg'], ['kiai', 'von'], ['johan', 'kiai'], ['lorenza', 'herzeg'], ['von', 'lorenza'], ['patryk', 'arbi'], ['von', 'ricky'], ['johan', 'patryk'], ['von', 'herzeg'], ['arbi', 'cappels'], ['emma', 'arbi'], ['emma', 'johan'], ['ricky', 'emma'], ['ricky', 'cappels'], ['johan', 'ricky'], ['johan', 'cappels'], ['herzeg', 'johan'], ['cappels', 'genos'], ['johan', 'genos'], ['herzeg', 'cappels']]; let quale = 0;
  function sfida() { const c = COPPIE[quale++ % COPPIE.length]; [['A', c[0]], ['B', c[1]]].forEach(function (q) { const i = $('#sf' + q[0]); i.src = SB.ritratti[q[1]]; i.classList.remove('entra'); void i.offsetWidth; i.classList.add('entra'); $('#n' + q[0]).textContent = L[q[1]].nome; }); }
  // la schermata iniziale si muove sulla canzone: 132 battiti al minuto, piu' i colpi veri di cassa e rullante
  const calmo = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches; let cassa = 0, rullo = 0, primaT = 0, primaB = -1, oraB = 0, gradi = 0;
  function colpiTra(L2, a, b) { let v = 0; for (let i = 0; i < L2.length && L2[i][0] <= b; i++) if (L2[i][0] > a) v = Math.max(v, L2[i][1]); return v; }
  function balla(ms) {
    requestAnimationFrame(balla); if (stato !== 'menu') { primaB = -1; return; } const T = SB.tema, dt = Math.min(0.1, (ms - oraB) / 1000 || 0.016); oraB = ms;
    const suona = SB.suoni.punto(), t = suona >= 0 ? suona : ms / 1000 % T.durata, b = (t - T.fase) / T.quarto, n = Math.floor(b), u = b - n, colpo = Math.exp(-u * 5.5);
    cassa *= Math.exp(-dt * 9); rullo *= Math.exp(-dt * 7); if (suona >= 0) { if (t > primaT && t - primaT < 0.3) { cassa = Math.max(cassa, colpiTra(T.cassa, primaT, t)); rullo = Math.max(rullo, colpiTra(T.rullante, primaT, t)); } } primaT = t;
    if (n !== primaB) { if (primaB >= 0 && n % 8 === 0) { sfida(); rullo = 1; } primaB = n; }
    const f = calmo ? 0.15 : 1, lato = n % 2 ? 1 : -1, e = 1 - Math.pow(1 - Math.min(1, u * 2.6), 3), piega = lato * (2 * e - 1), salto = Math.sin(Math.min(1, u * 1.35) * Math.PI), S2 = function (q, v) { $(q).style.transform = v; };
    // i due sfidanti molleggiano sulle gambe, uno di qua e uno di la'
    S2('#baA', 'translate(' + (piega * 1.5 * f + rullo * 1.6 * f) + '%,' + (-salto * 1.7 * f) + '%) rotate(' + piega * 1.9 * f + 'deg) scale(' + (1 + 0.035 * cassa * f) + ',' + (1 - 0.03 * colpo * f + 0.045 * cassa * f) + ')');
    S2('#baB', 'translate(' + (piega * 1.5 * f - rullo * 1.6 * f) + '%,' + (-salto * 1.7 * f) + '%) rotate(' + piega * 1.9 * f + 'deg) scale(' + (1 + 0.035 * cassa * f) + ',' + (1 - 0.03 * colpo * f + 0.045 * cassa * f) + ')');
    S2('#insegna', 'scale(' + (1 + (0.022 * colpo + 0.05 * cassa) * f) + ') rotate(' + (rullo * 1.3 * lato * f) + 'deg)');
    // i raggi scattano di mezzo spicchio a ogni battito, il fulmine frusta sul rullante
    S2('.raggi', 'rotate(' + ((n % 48 + e) * 7.5) * (calmo ? 0 : 1) + 'deg) scale(' + (1 + 0.05 * cassa * f) + ')'); $('.raggi').style.opacity = 0.72 + 0.28 * colpo;
    S2('#fulmine', 'translateX(' + (rullo * 1.2 * lato * f) + '%) scaleX(' + (1 + 0.035 * colpo * f + 0.09 * rullo * f) + ')'); $('#fulmine').style.opacity = 0.78 + 0.22 * Math.max(colpo, rullo);
    $('#bagliore').style.opacity = calmo ? 0.1 : 0.1 * colpo + 0.26 * cassa + 0.16 * rullo;
    S2('#vs', 'scale(' + (1 + (0.16 * colpo + 0.14 * cassa) * f) + ')'); const s = $('#tocca span'); s.style.opacity = 0.3 + 0.7 * Math.exp(-u * 2.2); s.style.transform = 'scale(' + (1 + 0.05 * colpo * f) + ')';
  }
  function via() {
    pulsanti(); sfida(); requestAnimationFrame(balla); setTimeout(function () { SB.suoni.avvia(); }, 400);
    try { SB.vista.avvia($('#tela')); } catch (e) { $('#errore').hidden = false; $('#errore').textContent = 'Questo browser non riesce a disegnare il 3D. Prova con Safari o Chrome aggiornati.'; return; }
    dpr = Math.min(2, window.devicePixelRatio || 1); SB.vista.vetrina.allestisci(inFila(scelta[0])); mostra('menu'); requestAnimationFrame(ciclo);
    const presto = toccoPresto.basta(); if (presto) $('#' + presto).click();
    setTimeout(function () { scorte(Object.keys(SB.mini).map(function (k) { return SB.mini[k]; })); }, 500);
  }
  SB.prova = { avanza: avanza, evento: evento, ferma: function () { ferma = true; }, premi: function (i, k, su) { if (su === false) presi[i].delete(k); else { presi[i].add(k); premuti[i].add(k); } }, get P() { return P; }, get O() { return O; }, get RE() { return RE; }, get REG() { return REG; }, get AL() { return AL; }, replay: replay, get stato() { return stato; } };
  via();
})();
