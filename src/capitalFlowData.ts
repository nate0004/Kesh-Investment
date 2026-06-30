// Financial-hub coordinates + the capital-flow arcs between them.
// Projection constants MUST match scripts/gen-world-dots.mjs so the hubs line
// up with the dotted continents in src/worldDots.json.

export const LAT_MAX = 83
export const LAT_MIN = -56

/** Equirectangular projection → normalized [0..1] map coordinates. */
export function project(lat: number, lng: number): { x: number; y: number } {
  return {
    x: (lng + 180) / 360,
    y: (LAT_MAX - lat) / (LAT_MAX - LAT_MIN),
  }
}

/** Natural width:height ratio of the normalized map (equal degrees per pixel). */
export const MAP_ASPECT = 360 / (LAT_MAX - LAT_MIN)

export interface Hub {
  name: string
  lat: number
  lng: number
}

// ~12 major financial centres.
export const hubs: Hub[] = [
  { name: 'New York', lat: 40.71, lng: -74.01 },
  { name: 'Toronto', lat: 43.65, lng: -79.38 },
  { name: 'São Paulo', lat: -23.55, lng: -46.63 },
  { name: 'London', lat: 51.51, lng: -0.13 },
  { name: 'Frankfurt', lat: 50.11, lng: 8.68 },
  { name: 'Dubai', lat: 25.2, lng: 55.27 },
  { name: 'Mumbai', lat: 19.08, lng: 72.88 },
  { name: 'Singapore', lat: 1.35, lng: 103.82 },
  { name: 'Hong Kong', lat: 22.32, lng: 114.17 },
  { name: 'Shanghai', lat: 31.23, lng: 121.47 },
  { name: 'Tokyo', lat: 35.68, lng: 139.69 },
  { name: 'Sydney', lat: -33.87, lng: 151.21 },
]

// Curated flow network (indices into `hubs`). Chosen to stay within the map
// frame (no antimeridian wrap) and read as a plausible capital-flow web.
export const arcs: [number, number][] = [
  [0, 3], // New York → London
  [3, 4], // London → Frankfurt
  [0, 1], // New York → Toronto
  [0, 2], // New York → São Paulo
  [3, 5], // London → Dubai
  [5, 6], // Dubai → Mumbai
  [6, 7], // Mumbai → Singapore
  [7, 8], // Singapore → Hong Kong
  [8, 9], // Hong Kong → Shanghai
  [9, 10], // Shanghai → Tokyo
  [10, 11], // Tokyo → Sydney
  [4, 9], // Frankfurt → Shanghai
]
