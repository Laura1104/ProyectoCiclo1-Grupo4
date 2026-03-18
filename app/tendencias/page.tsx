"use client"
import { useState } from "react"
import { TrendingUp } from "lucide-react"
import { trendingByCountry } from "@/lib/data"

const MAP_WIDTH = 900
const MAP_HEIGHT = 450

function latLngToXY(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * MAP_WIDTH
  const y = ((90 - lat) / 180) * MAP_HEIGHT
  return { x, y }
}

export default function TendenciasPage() {
  const [selected, setSelected] = useState<(typeof trendingByCountry)[0] | null>(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-3">
          <TrendingUp className="w-7 h-7 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Tendencias Gastronómicas Globales</h1>
        <p className="text-gray-500 mt-1">
          Explora las recetas más populares en cada país y descubre los sabores que están conquistando el mundo
        </p>
      </div>

      {/* Map Card */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <h2 className="font-bold text-base flex items-center gap-2 mb-1">
          <TrendingUp className="w-4 h-4 text-primary" />
          Tendencias Mundiales
        </h2>
        <p className="text-sm text-gray-500 mb-4">Descubre qué recetas son tendencia en diferentes países</p>

        <div className="relative w-full bg-gray-100 rounded-xl overflow-hidden" style={{ paddingBottom: "50%" }}>
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="absolute inset-0 w-full h-full"
            style={{ background: "#e8edf2" }}
          >
            {/* Simplified continent shapes */}
            {/* North America */}
            <ellipse cx="185" cy="165" rx="115" ry="90" fill="#d1d9e2" stroke="#c0c8d4" strokeWidth="1" />
            {/* South America */}
            <ellipse cx="235" cy="330" rx="65" ry="90" fill="#d1d9e2" stroke="#c0c8d4" strokeWidth="1" />
            {/* Europe */}
            <ellipse cx="460" cy="140" rx="55" ry="45" fill="#d1d9e2" stroke="#c0c8d4" strokeWidth="1" />
            {/* Africa */}
            <ellipse cx="480" cy="280" rx="65" ry="90" fill="#d1d9e2" stroke="#c0c8d4" strokeWidth="1" />
            {/* Asia */}
            <ellipse cx="650" cy="175" rx="140" ry="100" fill="#d1d9e2" stroke="#c0c8d4" strokeWidth="1" />
            {/* Australia */}
            <ellipse cx="750" cy="340" rx="60" ry="40" fill="#d1d9e2" stroke="#c0c8d4" strokeWidth="1" />

            {/* Dots */}
            {trendingByCountry.map((item) => {
              const { x, y } = latLngToXY(item.lat, item.lng)
              const isSelected = selected?.country === item.country
              return (
                <g key={item.country} onClick={() => setSelected(item)} style={{ cursor: "pointer" }}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 10 : 7}
                    fill="#E85D04"
                    opacity={0.9}
                  />
                  {isSelected && (
                    <circle cx={x} cy={y} r={14} fill="none" stroke="#E85D04" strokeWidth="2" opacity={0.5} />
                  )}
                </g>
              )
            })}
          </svg>

          {/* Tooltip */}
          {selected && (
            <div className="absolute top-3 right-3 bg-white shadow-lg rounded-xl p-3 text-sm max-w-[180px]">
              <p className="font-bold text-gray-900">{selected.country}</p>
              <p className="text-primary font-semibold">{selected.recipe}</p>
              <p className="text-gray-500 text-xs">{selected.category}</p>
            </div>
          )}
        </div>

        <p className="text-xs text-center text-gray-400 mt-3">
          <span className="inline-block w-2 h-2 rounded-full bg-primary mr-1" />
          Haz clic en los puntos para ver las tendencias
        </p>
      </div>

      {/* Trending list */}
      <div>
        <h2 className="font-bold text-lg mb-4">Lista de Tendencias</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trendingByCountry.map((item) => (
            <div
              key={item.country}
              onClick={() => setSelected(item)}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer border-2 transition-all ${
                selected?.country === item.country ? "border-primary" : "border-transparent hover:border-orange-200"
              }`}
            >
              <p className="text-sm font-medium text-gray-700">{item.country}</p>
              <p className="text-primary font-bold">{item.recipe}</p>
              <p className="text-xs text-gray-500">{item.category}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
