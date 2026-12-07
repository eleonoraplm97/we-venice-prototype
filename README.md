# We Venice — prototipo funzionante

Prototipo navigabile dell'app **We Venice** (tesi di laurea), costruito in React a partire dal file Figma `bozze-venezia` (pagina *PROTOTIPO* e *Design System*).

- 46 schermate, una per ogni frame Figma, con gli stessi collegamenti del prototipo Figma
- Flusso: splash (2 s) → log-in → scelta lingua / visitatore / residente
- Login simulato (Google, email, SPID/CIE), form con validazione, liste generate da dati, chat in cui si scrive davvero, preferiti, filtri mappa, impostazioni
- Stati dei componenti dal Design System (bottoni, campi di testo, toggle, chip, badge, slider): `src/styles/ds.css`
- Lo stato dell'app è salvato nel browser: con **↺ Ricomincia** nel pannello a sinistra (su desktop) si riparte da zero

## Avviarlo sul tuo computer

Serve [Node.js](https://nodejs.org) (versione 20 o successiva).

```bash
cd ~/Desktop/"prototipo We Venice"
npm install
npm run dev
```

Poi apri l'indirizzo che compare nel Terminale (di solito http://localhost:5173).

## Pubblicarlo su GitHub (con link pubblico)

1. Crea un repository vuoto su [github.com/new](https://github.com/new), ad esempio `we-venice-prototype` (senza README).
2. Dal Terminale, nella cartella del progetto:
   ```bash
   cd ~/Desktop/"prototipo We Venice"
   git init
   git add .
   git commit -m "Prototipo We Venice"
   git branch -M main
   git remote add origin https://github.com/TUO-UTENTE/we-venice-prototype.git
   git push -u origin main
   ```
   (In alternativa usa **GitHub Desktop**: *Add existing repository* → scegli la cartella → *Publish repository*.)
3. Su GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Dopo 1–2 minuti (tab **Actions**) il prototipo è online su `https://TUO-UTENTE.github.io/we-venice-prototype/`.

Ogni nuovo `git push` aggiorna il sito automaticamente (file `.github/workflows/deploy.yml`).

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/screens/` | una schermata per file; `export const id` = id del frame Figma |
| `src/components/` | StatusBar e Logo condivisi |
| `src/lib/nav.jsx` | navigazione tra schermate (`go`, `back`) |
| `src/lib/store.jsx` | stato simulato: utente, lingua, preferiti, messaggi, contenuti inviati |
| `src/styles/` | token colori/font e classi del Design System |
| `public/assets/` | icone e immagini esportate da Figma |
| `manifests/`, `scripts/`, `docs/`, `src/verify.jsx` | strumenti usati per generare il progetto (non servono all'app) |

Per modificare una schermata, apri il file in `src/screens/` cercando l'id del frame (es. `609:1511`).
