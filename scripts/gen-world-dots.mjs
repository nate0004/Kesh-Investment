// One-time generator: samples an equirectangular grid, keeps land points, and
// writes them (normalized 0..1) to src/worldDots.json for the CapitalFlowMap
// background. Re-run to change density. Dev-only — d3-geo/topojson/world-atlas
// are devDependencies and never ship in the app bundle.
//
// IMPORTANT: LAT_MIN / LAT_MAX / projection here MUST match src/capitalFlowData.ts
// (the `project()` helper) so hub coordinates line up with the dotted continents.
import { writeFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { geoContains } from 'd3-geo'
import { feature } from 'topojson-client'

const require = createRequire(import.meta.url)
const topo = require('world-atlas/land-110m.json')
const land = feature(topo, topo.objects.land)

// Crop the empty Arctic ocean and most of Antarctica so the band fills nicely.
const LAT_MAX = 83
const LAT_MIN = -56
const COLS = 165 // horizontal sample count (longitude resolution)
const ROWS = 70 // vertical sample count (latitude resolution)

const dots = []
for (let i = 0; i < COLS; i++) {
  for (let j = 0; j < ROWS; j++) {
    const x = i / (COLS - 1)
    const y = j / (ROWS - 1)
    const lng = x * 360 - 180
    const lat = LAT_MAX - y * (LAT_MAX - LAT_MIN)
    if (geoContains(land, [lng, lat])) {
      dots.push([Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000])
    }
  }
}

mkdirSync('src', { recursive: true })
writeFileSync('src/worldDots.json', JSON.stringify(dots))
console.log(`Wrote src/worldDots.json — ${dots.length} land dots (${COLS}x${ROWS} grid)`)
