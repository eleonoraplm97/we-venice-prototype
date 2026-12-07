import React from 'react'
import PlaceDetail from './_PlaceDetail.jsx'

export const id = '612:2'
export const title = 'Visitatori — Abbazia di San Giorgio Maggiore'
export const group = 'Visitatori'

// Dettaglio luogo (aperto dalla lista 609:2084). Struttura condivisa in _PlaceDetail.jsx.
export default function AbbaziaSanGiorgioMaggiore() {
  return (
    <PlaceDetail
      frameId="612:2"
      placeId="place-abbazia-san-giorgio"
      title="Abbazia di San Giorgio Maggiore"
      titleTop={64}
      subtitle="A Palladian church across the lagoon"
      photos={[
        { src: '1059d.jpg', w: 352, h: 158, crop: { left: '27.58%', top: 0, width: '44.83%', height: '100%' } },
        { src: 'e7188.jpg', w: 344, h: 160 },
        { src: 'ec05c.jpg', w: 344, h: 160 },
      ]}
      rating={{ value: '4.8', stars: 'f0345.svg', reviews: 532, type: 'Catholic basilica' }}
      overview="Cross the lagoon to see Andrea Palladio’s basilica and the paintings by Tintoretto inside. The bell tower offers a panoramic view of Venice and the lagoon."
      hours={{
        label: 'Plan your visit', badge: { text: 'Open', kind: 'ok' },
        rows: [['CHURCH', 'daily 9:00 • 19:00'], ['BELL TOWER', 'Last admission 16:00'], ['SERVICES', 'Visits may be restricted']],
      }}
      categories={['Churches', 'Architecture', 'Art', 'History', 'Lagoon views', 'Bell tower']}
      address={{ text: 'Island of San Giorgio Maggiore, Venice' }}
    />
  )
}
