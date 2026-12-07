import React from 'react'
import PlaceDetail from './_PlaceDetail.jsx'

export const id = '612:292'
export const title = 'Visitatori — Associazione culturale Spiazzi'
export const group = 'Visitatori'

// Dettaglio luogo (aperto dalla lista 609:2084). Struttura condivisa in _PlaceDetail.jsx.
export default function AssociazioneCulturaleSpiazzi() {
  return (
    <PlaceDetail
      frameId="612:292"
      placeId="place-spiazzi"
      title="Associazione culturale Spiazzi"
      titleTop={66}
      subtitle="An independent cultural space in Castello"
      photos={[
        { src: 'fa363.jpg', w: 140, h: 158 },
        { src: 'c589f.jpg', w: 140, h: 158 },
        { src: '3e507.jpg', w: 218, h: 163, crop: { left: 0, top: '0.02%', width: '100%', height: '99.95%' } },
      ]}
      rating={{ value: '4.7', stars: '44785.svg', reviews: 16, type: 'Independent art space' }}
      overview="Explore a different side of Venice’s art scene at this independent cultural space in Castello. Check the current programme to see what’s on before you go."
      hours={{
        label: 'Plan your visit',
        rows: [['GALLERY', 'Hours vary by exhibition'], ['EVENTS', 'Check the programme'], ['GROUPS', 'Contact the venue first']],
      }}
      categories={['Culture', 'Exhibitions', 'Contemporary art', 'Local artists', 'Community', 'Events']}
      address={{ text: 'Castello, Venice' }}
    />
  )
}
