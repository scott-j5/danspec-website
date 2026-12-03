import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { depot } from '../data'

const depotLatLng: L.LatLngExpression = [-36.1445053, 144.7618342]
const radiusMetres = 110_000

export function ServiceAreaMap() {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = container.current
    if (!node) return

    const map = L.map(node, { scrollWheelZoom: true })
    map.setView(depotLatLng, 7)

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    const area = L.circle(depotLatLng, {
      radius: radiusMetres,
      color: '#005da8',
      weight: 2,
      fillColor: '#005da8',
      fillOpacity: 0.16,
    }).addTo(map)

    L.marker(depotLatLng, {
      title: depot,
      icon: L.divIcon({
        className: 'depot-pin',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      }),
    })
      .addTo(map)
      .bindPopup(`<strong>Danspec Civil</strong><br>${depot}`)

    const fit = () => {
      map.invalidateSize()
      map.fitBounds(area.getBounds(), { padding: [20, 20] })
    }
    const frame = requestAnimationFrame(fit)

    return () => {
      cancelAnimationFrame(frame)
      map.remove()
    }
  }, [])

  return (
    <div
      ref={container}
      className="service-map"
      role="region"
      aria-label="Interactive map of the Echuca depot and the 120 kilometre operating radius"
    />
  )
}
