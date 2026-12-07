# We Venice — prototype app

**▶ Try the prototype: https://eleonoraplm97.github.io/we-venice-prototype/**

[English](#english) · [Italiano](#italiano)

---

## English

### The thesis

**Venice beyond the crowd.** *A cultural project supporting Venice’s social fabric through community and nudge design.*

Master’s thesis in Communication Design — Politecnico di Milano, School of Design, Academic Year 2025/2026.

Venice is the prime example of overtourism. The thesis argues that the city’s true wealth lies not only in its monumental heritage but above all in its social fabric, a Venice that today remains invisible: tourism communication does not tell its story and navigation tools do not make it reachable.

From these premises comes **We Venice**, a cultural project made up of two elements:

- the **Fondazione Vivi Venezia**, an independent body that guarantees a curated network of quality local businesses and curates, together with residents, content telling the stories, legends and knowledge of places;
- the **We Venice app**, a digital wayfinding system that guides visitors through a conscious discovery of the network and the city, suggesting routes that avoid the most crowded areas. Following nudge design principles, the detour is not imposed but made desirable.

The goal is twofold: to make the lived-in city accessible to visitors, offering a more authentic visiting experience, and to lay the foundations for a mechanism that actively supports Venice’s social fabric and local businesses.

### This repository

This repository contains the **interactive prototype of the We Venice app**, described in chapter 6 of the thesis (*The digital platform*). It turns the Figma screens into an app that can be used in a browser or installed on a phone, so that the use scenarios in section 6.4 can be tried first-hand.

The app has two sides:

- **Visitors**: map with suggested slow routes, filters by category, guided navigation with nearby editorial content (text and audio), the network of places, favourites, messages with businesses, useful information.
- **Residents**: dashboard of their contributions, submission of editorial content, application of a business to join the network, messages, account.

### How to try it

- **On a computer**: open the link above. The **☰ Screens** button (top left) opens a panel listing every screen, so you can jump to any of them; **↺ restart** starts again from the splash page.
- **On a phone**: open the link and add the app to the Home screen (Safari: *Share → Add to Home Screen*; Chrome: *⋮ → Add to Home screen*). It then opens full screen, like an installed app.
- Every time the app is opened it starts from scratch: nothing entered during a session is kept.

Suggested paths, following the three scenarios in section 6.4 of the thesis:

1. **A visitor looking for a different Venice** (6.4.1): *Log-in (select profile)* → *I’m a visitor* → *Sign in with Google* → map → search bar → *Start the slow route* → nearby content → *Listen now*.
2. **A business applying to join the network** (6.4.2): *I’m a resident* → *Sign in with SPID/CIE* → *My business* → *Add a new business* → fill in the form and apply → the new business appears in the list as *under review*.
3. **A resident proposing editorial content** (6.4.3): resident dashboard → *Suggest new content* → fill in the form → *Submit content*.

### What is real and what is simulated

The prototype reproduces the interfaces, the navigation and the main interactions designed in Figma. It does not connect to any real service:

- sign-in (Google, email, SPID/CIE) is simulated, with sample users;
- places, routes, crowding levels, messages and content are sample data; routes are not calculated on real data from the Venice Smart Control Room, which are not publicly available (see thesis, 7.2 *Critical issues*);
- what the user enters (favourites, messages, submitted content and businesses) is kept only while the app is open;
- the app is in English, considered the language most widely spoken among visitors.

As set out in the thesis (7.3 *Future developments*), the next steps would be integration with real-time VSCR data, development of the interface, user experience evaluation, testing on a limited sample, and a multilingual version, including writing systems other than the Latin alphabet.

### Technical notes

- Built with **React** and **Vite**, starting from the Figma file of the project: each screen corresponds to a Figma frame and the links between screens follow the Figma prototype.
- The **design system** (colours, typography and component states: buttons, text fields, toggles, chips, badges, sliders) is reproduced in `src/styles/ds.css`. Visitors use the blue theme, residents the orange one.
- Typeface: Stack Sans Headline. Images and icons are exported from the Figma file (`public/assets/`).
- Anonymous visit statistics with **GoatCounter** (no cookies, no personal data), to see how many people try the prototype and which screens they open.
- Published with **GitHub Pages**: every push to `main` rebuilds and updates the site (`.github/workflows/deploy.yml`). The app can be installed on the Home screen (web app manifest).

To run it locally (requires [Node.js](https://nodejs.org) 20 or later):

```bash
npm install
npm run dev
```

| Folder | Contents |
|---|---|
| `src/screens/` | one file per screen; `export const id` is the Figma frame id |
| `src/components/` | shared elements (status bar, logo) |
| `src/lib/` | navigation between screens and simulated app state |
| `src/styles/` | design tokens and design system classes |
| `public/assets/` | images and icons exported from Figma |

### Credits

**Eleonora Palma** — design, research and prototype

Supervisor: **Luciano Walter Galimberti** · Co-supervisor: **Valentina Fisichella**

Politecnico di Milano, School of Design — MSc in Communication Design, A.Y. 2025/2026

© 2026 Eleonora Palma. All rights reserved. Developed for academic purposes as part of a master’s thesis.

---

## Italiano

### La tesi

**Venezia oltre la folla.** *Un progetto culturale a sostegno del tessuto sociale veneziano, attraverso la comunità e il nudge design.*

Tesi di Laurea Magistrale in Design della Comunicazione — Politecnico di Milano, Scuola del Design, Anno Accademico 2025/2026.

Venezia è l’esempio d’eccellenza del fenomeno dell’overtourism. La tesi sostiene che la vera ricchezza della città non risieda soltanto nel suo patrimonio monumentale, ma soprattutto nel suo tessuto sociale: una Venezia che oggi resta invisibile, perché la comunicazione turistica non la racconta e gli strumenti di navigazione non la rendono raggiungibile.

Da queste premesse nasce **We Venice**, un progetto culturale articolato in due elementi:

- la **Fondazione Vivi Venezia**, ente indipendente che fa da garante di una rete selezionata di attività locali di qualità e cura, insieme ai residenti, i contenuti che raccontano storie, leggende e saperi dei luoghi;
- l’**app We Venice**, un sistema di wayfinding digitale che guida il visitatore in una scoperta consapevole della rete e della città, proponendo percorsi che evitano le aree più affollate. Secondo i principi del nudge design, la deviazione non viene imposta, ma resa desiderabile.

L’obiettivo è duplice: rendere accessibile al visitatore la città vissuta, offrendo un’esperienza di visita più autentica, e porre le basi per un meccanismo di supporto attivo al tessuto sociale e alle attività veneziane.

### Questo repository

Il repository contiene il **prototipo interattivo dell’app We Venice**, descritta nel capitolo 6 della tesi (*La piattaforma digitale*). Trasforma le schermate progettate in Figma in un’app utilizzabile dal browser o installabile sul telefono, così da poter provare direttamente gli scenari d’uso del paragrafo 6.4.

L’app ha due lati:

- **Visitatori**: mappa con percorsi lenti suggeriti, filtri per categoria, navigazione guidata con contenuti editoriali vicini (testo e audio), la rete dei luoghi, preferiti, messaggi con le attività, informazioni utili.
- **Residenti**: dashboard dei propri contributi, invio di contenuti editoriali, richiesta di ingresso di un’attività nella rete, messaggi, account.

### Come provarlo

- **Da computer**: apri il link in cima alla pagina. Il pulsante **☰ Screens** (in alto a sinistra) apre un pannello con l’elenco di tutte le schermate, per saltare a quella che si vuole; **↺ restart** riparte dalla splash page.
- **Da telefono**: apri il link e aggiungi l’app alla schermata Home (Safari: *Condividi → Aggiungi alla schermata Home*; Chrome: *⋮ → Aggiungi a schermata Home*). Da lì si apre a tutto schermo, come un’app installata.
- A ogni apertura l’app riparte da zero: nulla di quanto inserito durante una sessione viene conservato.

Percorsi consigliati, che seguono i tre scenari del paragrafo 6.4 della tesi:

1. **Un visitatore che cerca un’altra Venezia** (6.4.1): *Log-in (select profile)* → *I’m a visitor* → *Sign in with Google* → mappa → barra di ricerca → *Start the slow route* → contenuto vicino → *Listen now*.
2. **Un’attività che chiede di entrare nella rete** (6.4.2): *I’m a resident* → *Sign in with SPID/CIE* → *My business* → *Add a new business* → compila il modulo e invia → la nuova attività compare nell’elenco come *under review*.
3. **Una cittadina che propone un contenuto editoriale** (6.4.3): dashboard del residente → *Suggest new content* → compila il modulo → *Submit content*.

### Cosa è reale e cosa è simulato

Il prototipo riproduce le interfacce, la navigazione e le principali interazioni progettate in Figma, ma non si collega a nessun servizio reale:

- l’accesso (Google, email, SPID/CIE) è simulato, con utenti di esempio;
- luoghi, percorsi, livelli di affollamento, messaggi e contenuti sono dati di esempio; i percorsi non sono calcolati sui dati reali della Venice Smart Control Room, che non sono pubblici (cfr. tesi, 7.2 *Punti critici*);
- ciò che l’utente inserisce (preferiti, messaggi, contenuti e attività inviati) resta solo finché l’app è aperta;
- l’app è in inglese, ritenuta la lingua più diffusa tra i visitatori.

Come indicato nella tesi (7.3 *Sviluppi futuri*), i passi successivi sarebbero l’integrazione con i dati in tempo reale della VSCR, lo sviluppo dell’interfaccia, la valutazione dell’esperienza utente, una fase di test su un campione limitato e una versione multilingue, anche con sistemi di scrittura diversi dall’alfabeto latino.

### Note tecniche

- Realizzato con **React** e **Vite** a partire dal file Figma del progetto: ogni schermata corrisponde a un frame Figma e i collegamenti tra schermate seguono il prototipo Figma.
- Il **design system** (colori, tipografia e stati dei componenti: pulsanti, campi di testo, toggle, chip, badge, slider) è riprodotto in `src/styles/ds.css`. I visitatori usano il tema blu, i residenti quello arancione.
- Carattere tipografico: Stack Sans Headline. Immagini e icone sono esportate dal file Figma (`public/assets/`).
- Statistiche anonime delle visite con **GoatCounter** (nessun cookie, nessun dato personale), per sapere quante persone provano il prototipo e quali schermate aprono.
- Pubblicato con **GitHub Pages**: ogni push sul branch `main` ricostruisce e aggiorna il sito (`.github/workflows/deploy.yml`). L’app è installabile sulla schermata Home (web app manifest).

Per avviarlo sul proprio computer (serve [Node.js](https://nodejs.org) 20 o successivo):

```bash
npm install
npm run dev
```

La struttura delle cartelle è descritta nella tabella della sezione inglese.

### Crediti

**Eleonora Palma** — progetto, ricerca e prototipo

Relatore: **Luciano Walter Galimberti** · Correlatrice: **Valentina Fisichella**

Politecnico di Milano, Scuola del Design — Laurea Magistrale in Design della Comunicazione, A.A. 2025/2026

© 2026 Eleonora Palma. Tutti i diritti riservati. Sviluppato a fini accademici nell’ambito di una tesi di laurea magistrale.
