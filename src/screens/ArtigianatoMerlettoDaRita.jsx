import React from 'react'
import PlaceDetail from './_PlaceDetail.jsx'

export const id = '612:147'
export const title = 'Visitatori — Artigianato del Merletto “Da Rita”'
export const group = 'Visitatori'

// Dettaglio luogo (aperto dalla lista 609:2084). Struttura condivisa in _PlaceDetail.jsx.
export default function ArtigianatoMerlettoDaRita() {
  return (
    <PlaceDetail
      frameId="612:147"
      placeId="place-merletto-da-rita"
      title="Artigianato del Merletto “Da Rita”"
      titleTop={64}
      subtitle="Traditional Venetian lacemaking"
      photos={[{ src: '9be6f.jpg', w: 352, h: 158, box: 352 }]}
      rating={{
        value: '4.2', stars: 'e9eb1.svg', reviews: 107, type: 'Lace shop & workshop',
        // mezza stella (Vector 97, 4×8) sovrapposta alla quinta stella
        extra: { src: 'ba4e7.svg', style: { left: 81, top: 5.5, width: 4, height: 8 } },
      }}
      overview="Take a closer look at Venetian lace, from delicate floral patterns to finely worked edges. Ask about the stitches and tools behind the pieces on display."
      hours={{
        label: 'Opening hours', badge: { text: 'Closed', kind: 'ko' },
        rows: [['MON-WED', '10:00-12:00 • 14:00-17:00'], ['LACEWORK', 'Ask about demonstrations']],
      }}
      categories={['Crafts', 'Lacemaking', 'Textiles', 'Shopping', 'Local traditions', 'Handmade']}
      address={{ text: 'Murano, Venice' }}
    />
  )
}
