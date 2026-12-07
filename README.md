# We Venice — prototipo funzionante

**▶ Prova il prototipo: https://eleonoraplm97.github.io/we-venice-prototype/**

Prototipo navigabile dell'app **We Venice** (tesi di laurea), costruito in React a partire dal file Figma `bozze-venezia` (pagina *PROTOTIPO* e *Design System*).

- Una schermata per ogni frame Figma, con gli stessi collegamenti del prototipo Figma
- Flusso: splash (2 s) → log-in → scelta lingua / visitatore / residente
- Login simulato (Google, email, SPID/CIE), form con validazione, liste generate da dati, chat in cui si scrive davvero, preferiti, mappe trascinabili con filtri, percorsi animati, impostazioni
- Stati dei componenti dal Design System (bottoni, campi di testo, toggle, chip, badge, slider): `src/styles/ds.css`
- A ogni apertura l'app riparte da zero; su desktop il pannello a sinistra permette di saltare a qualsiasi schermata

## Avviarlo sul tuo computer

Serve [Node.js](https://nodejs.org) (versione 20 o successiva).

```bash
cd ~/Desktop/"prototipo We Venice"
npm install
npm run dev
```

Poi apri l'indirizzo che compare nel Terminale (di solito http://localhost:5173).

## Pubblicazione

Il sito è pubblicato con GitHub Pages: ogni push sul branch `main` lo ricostruisce e aggiorna automaticamente (`.github/workflows/deploy.yml`).

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/screens/` | una schermata per file; `export const id` = id del frame Figma |
| `src/components/` | StatusBar e Logo condivisi |
| `src/lib/nav.jsx` | navigazione tra schermate (`go`, `back`) |
| `src/lib/store.jsx` | stato simulato: utente, lingua, preferiti, messaggi, contenuti inviati |
| `src/styles/` | token colori/font e classi del Design System |
| `public/assets/` | icone e immagini esportate da Figma |
| `scripts/`, `docs/`, `src/verify.jsx` | strumenti usati per generare il progetto (non servono all'app) |

Per modificare una schermata, apri il file in `src/screens/` cercando l'id del frame (es. `609:1511`).
