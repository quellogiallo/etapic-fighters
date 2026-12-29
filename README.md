# Ultimate Etapic Fighters

Picchiaduro uno contro uno ambientato ad Alessandria. Si gioca nel browser, col telefono o al computer: contro il computer, in due sulla stessa tastiera, online, in torneo.

È un sito statico: niente da installare, niente da compilare. GitHub Pages pubblica la cartella così com'è.

## Provarlo sul proprio computer

Serve un piccolo server locale (aprendo `index.html` con un doppio clic il browser blocca immagini e suoni):

```bash
python3 -m http.server 8000
```

Poi si apre `http://localhost:8000`. Da un telefono sulla stessa rete: `http://<indirizzo del computer>:8000`.

## Prima di pubblicare

```bash
node strumenti/versioni.mjs
```

Aggiorna le impronte dei file (`?v=...`) in `index.html` e `js/dati/risorse.js`, e la versione usata dall'online. Senza, per qualche minuto un telefono può mescolare file vecchi e nuovi.

## Dove sta cosa

| Cartella o file | Che cosa contiene |
| --- | --- |
| `index.html` | Le schermate (una `<section data-nome="...">` ciascuna) e l'elenco dei file da caricare, in ordine |
| `css/stile.css` | Tutto lo stile. Il carattere Anton è in `css/carattere-anton.css` |
| `js/gioco.js` | Menu, comandi, barre, torneo, shop, online, replay e il ciclo della partita |
| `js/lotta/motore.js` | Le regole del combattimento, senza grafica: caratteristiche, mosse, danni |
| `js/lotta/computer.js` | Come ragiona l'avversario guidato dal computer |
| `js/grafica/corpi.js` | I corpi dei lottatori, i costumi, le scarpe, gli oggetti |
| `js/grafica/pose.js` | Dove stanno mani, piedi e busto in ogni mossa |
| `js/grafica/vista.js` | Il disegno della partita: arene, effetti, umiliazioni, telecamera, vetrina del menu |
| `js/grafica/schermo.js` | Dal 3D all'immagine finale: riflessi, bagliore, colori |
| `js/grafica/preparazione.js` | Prepara in anticipo quello che serve alla scheda grafica |
| `js/suoni.js` | Effetti, musiche e voci |
| `js/rete.js` | Le sale e i duelli online |
| `js/ambra/` | Il ragazzo, le stoffe e la bici presi dal gioco Ambra: la base di tutti i corpi |
| `js/dati/risorse.js` | L'elenco di immagini, musiche e voci, con i dati misurati su ogni file audio |
| `js/librerie/` | Three.js r128, non modificato |
| `immagini/`, `audio/` | I file veri e propri |

I file più lunghi cominciano con l'indice delle loro sezioni. Ogni file aggiunge un pezzo a `window.SB` (`SB.motore`, `SB.vista`, `SB.suoni`...); quelli di Ambra usano `window.PZ`.

## Come si muove una partita

1. `gioco.js` raccoglie i tasti e chiama il **motore** a passi fissi di 1/60 di secondo.
2. Il motore aggiorna i due lottatori e scrive in `P.ev` quello che è successo (un colpo, una parata, una caduta).
3. **Vista** e **suoni** leggono lo stato e gli eventi, e li trasformano in immagini e rumori. Non cambiano mai la partita.

Il motore è deterministico: stessi tasti e stesso seme danno la stessa partita. Online e replay funzionano solo per questo, quindi in `motore.js` non vanno usati `Math.random`, orologi o misure dello schermo.

## Tenerlo fluido

- **Niente nasce a partita iniziata.** Un effetto nuovo si crea in una funzione `creaQualcosa()` di `vista.js` e si aggiunge all'elenco di `occorrente()`. Così viene preparato dietro alla scritta "Entrano in...". Se nasce al primo uso, il gioco si ferma per qualche decimo di secondo.
- **I lottatori si costruiscono a pezzetti.** Le funzioni che li vestono in `corpi.js` hanno degli `yield`: lì il lavoro si può interrompere e riprendere al fotogramma dopo. La vetrina li prepara tutti in fila già dal menu (`allestisci()` in `vista.js`) e chi viene toccato passa davanti. In una funzione nuova basta uno `yield` ogni pochi millisecondi di lavoro, tra un capo e l'altro.
- **Una sola memoria a 4 campioni.** Fondale e lottatori usano la stessa, uno dopo l'altro (`schermo.js`): è la parte più cara di ogni fotogramma.
- **I file della prossima schermata si scaricano prima**, uno alla volta: `scorte()` in `gioco.js` per le immagini, `SB.suoni.scarica()` e `SB.suoni.apri()` per la musica.
- **Niente immagini o suoni dentro al codice.** Vanno in `immagini/` o `audio/` e si elencano in `risorse.js`.

## Modifiche frequenti

- **Un costume:** la funzione che veste il corpo (`function*`, con `yield*` se parte da un altro lottatore) e la riga in `COSTUMI` in `corpi.js`; nome, prezzo e rarità in `COSTUMI` in `gioco.js`; i due ritratti (grande e `mini/`) in `risorse.js`.
- **Una frase:** `FRASI` in `gioco.js`.
- **La forza di una mossa:** `motore.js`. Dopo, due telefoni con versioni diverse non possono giocare insieme finché non ricaricano la pagina: è voluto.
- **Una canzone:** il file in `audio/musica/` e la sua riga in `SB.battaglie`, con durata e battito.
