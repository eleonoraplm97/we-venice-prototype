import React from 'react'
import { a } from '../lib/asset.js'

// Logo "we venice" (gruppo "primary_black" nel file Figma), esportato da Figma come PNG a 4x
// per restare nitido a ogni dimensione. Geometria originale: 256 × 92.42 px (splash).
export default function Logo({ width = 256, style }) {
  return (
    <img
      src={a('logo-wevenice@4x.png')}
      alt="We Venice"
      draggable={false}
      style={{ position: 'absolute', width, height: width * (92.42 / 256), objectFit: 'contain', ...style }}
    />
  )
}
