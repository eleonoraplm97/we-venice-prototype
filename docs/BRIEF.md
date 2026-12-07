# Brief per l'implementazione delle schermate (We Venice prototype)

Stiamo trasformando il prototipo Figma di una tesi di laurea (app "We Venice") in un prototipo React funzionante.
Il progetto base è già pronto: leggilo prima di iniziare (`src/App.jsx`, `src/lib/*`, `src/components/*`, `src/styles/*`, `src/screens/Splash.jsx`, `src/screens/Login.jsx` = esempi di riferimento).

## Percorsi
- Tool file (Read/Write/Edit/Glob/Grep): `/Users/eleonora/Desktop/prototipo We Venice`
- Bash (sandbox Linux): `/sessions/ecstatic-laughing-curie5c7d0d/mnt/prototipo We Venice`
- Figma fileKey: `MprTiD6Oi2G4u2aLjWRSDt` — pagina `PROTOTIPO` (id `609:945`), design system pagina `473:5497` (frame `DS_visitors` 473:19193, `DS_residents` 473:19005)

## Stack e regole
- React 19 + Vite, JavaScript (JSX). **Niente Tailwind** né altre librerie: converti il codice Tailwind di `get_design_context` in **stili inline React** (come in Login.jsx) o in un file CSS dedicato `src/screens/<Nome>.css` importato dalla schermata. Preserva esattamente valori, font-weight, line-height, colori.
- Font: `font-family` è già globale (Stack Sans Headline). Mappa `font-['Stack_Sans_Headline:Light']` → `fontWeight: 300`; ExtraLight → 200; Regular → 400; Medium → 500; SemiBold → 600; Bold → 700. Outfit SemiBold = `fontFamily: 'var(--font-status)', fontWeight: 600`.
- Ogni schermata = un file `src/screens/<NomeInPascalCase>.jsx` con:
  ```js
  export const id = '609:1053'          // id del frame Figma
  export const title = 'Visitatori — log-in'   // nome leggibile in italiano per il pannello demo
  export const group = 'Visitatori'     // 'Accesso' | 'Residenti' | 'Visitatori'
  export default function NomeSchermata() { return <div className="screen" data-node-id="609:1053">…</div> }
  ```
  La registrazione è automatica (import.meta.glob). L'artboard è 402×827, come i frame Figma: puoi mantenere il posizionamento assoluto del design, ma usa flex/scroll dove serve per le parti interattive (liste che scorrono → `className="scroll-y"` su un contenitore con altezza fissa, carousel orizzontali → `scroll-x`).
- La radice NON deve avere `rounded-[60px]` (la cornice del telefono lo fa già).
- Usa `<StatusBar />` (src/components/StatusBar.jsx) al posto del frame "StatusBar", e `<Logo width={…} style={{left, top}} />` per il logo "we venice" (gruppo primary_black) — calcola left/top/width dai valori del design (larghezza originale 256 px).

## Asset (immagini e icone)
- La sandbox NON può scaricare da figma.com: **non usare curl**. Per ogni asset che usi, aggiungi una voce al tuo manifest `manifests/<gruppo>.json` (oggetto JSON `{"<nomefile>": "<url completo figma>"}`, es. `"6d8c0.svg": "https://www.figma.com/api/mcp/asset/e332…/6d8c0.svg"`). Gli asset verranno scaricati tutti insieme alla fine e messi in `public/assets/`.
- Nel codice riferisci l'asset con `a('6d8c0.svg')` (import `{ a } from '../lib/asset.js'`). Mai URL figma nel codice.
- Il nome file è quello finale dell'URL (`…/6d8c0.svg` → `6d8c0.svg`). Se lo stesso nome compare con URL diversi va bene: tieni il primo.
- Usa ogni asset nella stessa posizione/dimensione del design (rispetta i wrapper con inset negativi). Non ridisegnare icone, non sostituirle.
- Mappe o illustrazioni troppo complesse (centinaia di vettori): puoi usare un unico render esportato del gruppo con `download_assets` (nodeId del gruppo, formato png o svg) e aggiungere l'URL `export` al manifest con un nome tipo `map-609-2391.png`.

## Navigazione (dal prototipo Figma)
- `const { go, back, replace } = useNav()` da `../lib/nav.jsx`. `go('609:1511')` apre una schermata; `back()` = azione "Back" di Figma.
- Per conoscere i collegamenti delle tue schermate esegui (read-only) con `use_figma`, sostituendo gli id:
  ```js
  const page = await figma.getNodeByIdAsync('609:945'); await figma.setCurrentPageAsync(page);
  const want = new Set(['609:1053','609:1189']); const out = [];
  for (const f of page.children) { if (!want.has(f.id) || !('findAll' in f)) continue;
    for (const n of [f, ...f.findAll(n => n.reactions && n.reactions.length)]) for (const r of (n.reactions||[])) for (const a of (r.actions||[]))
      out.push([f.id, n.id, n.name, r.trigger?.type, r.trigger?.timeout||'', a.type, a.destinationId||''].join('|')); }
  return out;
  ```
  Implementa OGNI collegamento sul nodo corrispondente (data-node-id). Se un elemento chiaramente interattivo non ha collegamento, aggiungilo in modo sensato e annotalo con un commento `// aggiunto: non collegato in Figma`.
- Tab bar in basso: implementala nella schermata dal design (è diversa per tab attivo). Collegamenti standard —
  Visitatori: explore/Map → `609:2391`, list/Explore → `609:2084`, saved → `609:1962`, chat → `609:1868`, info → `609:2804`, account → `609:2700`.
  Residenti: dashboard (Group 41) → `609:3487`, my business (Vector) → `609:1261`, chat/messages → `609:1397`, account → `609:1299`.

## Stato simulato (src/lib/store.jsx)
`const { state, login, logout, setLang, toggleFavorite, sendMessage, addSubmission, updateSubmission, setMapFilters, setSetting } = useStore()`.
Usalo per rendere il prototipo vivo: preferiti (cuore che si riempie, lista preferiti), chat (scrivi e invia messaggi che appaiono in fondo alla conversazione, con risposta finta dopo ~1,5 s se vuoi), form dei residenti (i contenuti inviati compaiono come "Under review"), filtri mappa, toggle impostazioni, logout dall'account (→ `609:988`). `useToast()` da `../lib/toast.js` per conferme brevi.

## Design system (src/styles/ds.css)
Classi già pronte con tutti gli stati del DS: `ds-btn-primary`, `ds-btn-secondary`, `ds-btn-tertiary`, `ds-field` (+ `is-error`, messaggio `ds-field-error`), `ds-search`, `ds-toggle` (+ `is-on`), `ds-badge ok|ko|wait`, `ds-chip` (+ `is-selected`), `ds-slider`, e `tap` (feedback al tocco). Aggiungi il tema `t-v` (visitatori, blu) o `t-r` (residenti, arancio). Usa questi componenti per bottoni, campi di testo, toggle, chip, badge di stato, così stati click/focus/compilato/errore/disabilitato funzionano davvero. Puoi sovrascrivere posizione/dimensione inline.
- Campi di testo del design → `<input>`/`<textarea>` veri con placeholder uguale al testo grigio del design; validazione semplice (email, campi obbligatori) con stato errore del DS; bottone primario disabilitato finché il form non è valido (se ha senso).
- Liste (messaggi, preferiti, attività): genera gli elementi da array di dati nella schermata (stesso aspetto del design), così sono facili da estendere.

## Verifica
- Dopo aver scritto le schermate esegui `bash "/sessions/ecstatic-laughing-curie5c7d0d/mnt/prototipo We Venice/scripts/check.sh"` e correggi gli errori finché vedi `BUILD_OK`.
- Confronta con attenzione il tuo JSX con lo screenshot restituito da `get_design_context` (testi, ordine, colori, dimensioni). Non c'è un browser per renderizzare: controlla a mano coordinate e stili.
- Non modificare file fuori dal tuo gruppo (eccetto aggiungere nuove classi in un tuo CSS). Se ti serve un cambiamento in file condivisi (lib, components, styles), non farlo: scrivilo nel resoconto finale.

## Resoconto finale (breve)
Elenco file creati, collegamenti aggiunti non presenti in Figma, eventuali problemi o asset mancanti.
