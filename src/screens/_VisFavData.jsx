import { useEffect } from 'react'
import { useStore } from '../lib/store.jsx'
import { PLACES as EXPLORE_PLACES } from './VisitatoriEsplora.jsx'

// Dati dei preferiti visitatori (luoghi + contenuti editoriali).
// Gli id dei luoghi sono condivisi con la schermata Esplora (state.favorites contiene questi id).
// `img`: immagine dentro il riquadro blu 54×54 (dimensioni/ritaglio come nel file Figma).
// `heart`: svg "cuore pieno + freccia" (43.889×17) usato nel design per quella riga.
// `to`: schermata di dettaglio.
const BASE_PLACES = [
  {
    id: 'place-aquaria', name: 'Aquaria', category: 'Culture • independent exhibition spaces',
    area: 'San Polo', distance: '0.3 km', open: true, heart: '4ef9d-vis-preferiti.svg',
    img: { src: 'fdebc.jpg', w: 88, h: 110, cover: true },
    to: null, // nessuna schermata di dettaglio nel file Figma
  },
  {
    id: 'place-merletto-da-rita', name: 'Artigianato del Merletto “Da Rita”', category: 'Crafts • Murano lace',
    area: 'Murano', distance: '10.1 km', open: true, heart: '4ef9d-vis-preferiti.svg',
    img: { src: '9be6f.jpg', w: 69, h: 54, crop: { height: '100%', left: '-39.13%', top: 0, width: '139.13%' } },
    to: '612:147', // aggiunto: non collegato in Figma
  },
  {
    id: 'place-abbazia-san-giorgio', name: 'Abbazia di San Giorgio Maggiore', category: 'Churches • Catholic basilica',
    area: 'Dorsoduro', distance: '1.2 km', open: true, heart: '4ef9d-vis-preferiti.svg',
    img: { src: '1059d.jpg', w: 56, h: 56, cover: true },
    to: '612:2', // aggiunto: non collegato in Figma
  },
  {
    id: 'place-spiazzi', name: 'Associazione culturale Spiazzi', category: 'Culture • independent exhibition spaces',
    area: 'Castello', distance: '1.5 km', open: true, heart: '4ef9d-vis-preferiti.svg',
    img: { src: 'fa363.jpg', w: 54, h: 54, cover: true },
    to: '612:292', // aggiunto: non collegato in Figma
  },
]

// Tutti gli altri luoghi della schermata Esplora (609:2084): se l'utente li salva da lì compaiono qui,
// sempre con il cuore pieno (in Preferiti ogni elemento è, per definizione, salvato).
export const PLACES = [
  ...BASE_PLACES,
  ...EXPLORE_PLACES.filter((e) => !BASE_PLACES.some((b) => b.id === e.id)).map((e) => ({
    id: e.id, name: e.name, category: e.sub, area: e.district, distance: e.km,
    open: e.status === 'ok', statusText: e.statusText, status: e.status,
    heart: '4ef9d-vis-preferiti.svg',
    img: { src: e.img.src, w: 54, h: 54, cover: true },
    to: e.to || null,
  })),
]

export const CONTENTS = [
  {
    id: 'content-toletta-witch', name: 'The Toletta Witch’s Alarm Clock', sub: 'Folk legends • Dorsoduro',
    icon: { src: '36142.svg' }, gap: 12, titleWeight: 400, heart: '4ef9d-vis-preferiti.svg', to: '609:3410',
  },
  {
    id: 'content-riva-sette-martiri', name: 'The Riva dei Sette Martiri', sub: 'Local history • World War II',
    icon: { src: '6a19c.svg', boxed: true }, gap: 13, titleWeight: 400, titleSize: 13, heart: '4ef9d-vis-preferiti.svg', to: null,
  },
]

// Preferiti presenti nel design = preferiti iniziali.
export const DEFAULT_FAVORITES = ['place-aquaria', 'place-merletto-da-rita', 'content-toletta-witch', 'content-riva-sette-martiri']

// Alla prima apertura, se non ci sono preferiti, usa quelli del design (flag favSeeded nello stato).
export function useSeededFavorites() {
  const { state, set } = useStore()
  useEffect(() => {
    if (!state.favSeeded) set((s) => ({ favSeeded: true, favorites: s.favorites.length ? s.favorites : DEFAULT_FAVORITES }))
  }, [state.favSeeded, set])
  if (state.favSeeded) return state.favorites
  return state.favorites.length ? state.favorites : DEFAULT_FAVORITES
}
