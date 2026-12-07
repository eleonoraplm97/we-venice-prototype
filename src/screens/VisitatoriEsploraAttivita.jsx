import React from 'react'
import PlaceDetail from './_PlaceDetail.jsx'

export const id = '609:3119'
export const title = 'Visitatori — esplora: attività (Venezia Stampa)'
export const group = 'Visitatori'

// Dettaglio attività "Venezia Stampa" (aperta dalla lista 609:2084). Struttura condivisa in _PlaceDetail.jsx.
export default function VisitatoriEsploraAttivita() {
  return (
    <PlaceDetail
      frameId="609:3119"
      placeId="place-venezia-stampa"
      title="Venezia Stampa"
      titleTop={76}
      subtitle="By Michele Vianello and Luca Rossi"
      photos={[
        { src: 'fb945.jpg', w: 324, h: 216 },
        { src: '50428.jpg', w: 162, h: 216 },
        { src: 'f9611.jpg', w: 324, h: 216 },
      ]}
      rating={{ value: '4.9', stars: 'f0345.svg', reviews: 33, type: 'Print shop' }}
      overview="A small print shop in the heart of Venice, one of the most important cities in the history of printing. We carry on the tradition of Aldus Manutius with our Heidelberg presses and unique products."
      hours={{
        label: 'Opening hours', badge: { text: 'Open', kind: 'ok' },
        rows: [['MON–FRI', '9:00-13:00 •  15:00-19:00 '], ['SATURDAY', '10:00-18:00 '], ['SUNDAY', 'closed']],
      }}
      categories={['Crafts', 'Letterpress printing', 'Workshop', 'Bookbinding', 'Screen printing', 'Movable type']}
      address={{ text: 'Santa Croce 2173 – 30135 Venezia (VE)', km: '0.3 km', web: 'https://veneziastampa.com/' }}
    />
  )
}
