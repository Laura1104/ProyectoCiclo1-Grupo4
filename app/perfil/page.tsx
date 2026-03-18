"use client"
import { useState } from "react"
import { BookOpen, Heart, Medal } from "lucide-react"
import RecipeCard from "@/components/RecipeCard"
import { recipes } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"
import { useUser } from "@/lib/userContext"

const favoriteRecipes = recipes.filter((r) => r.liked)
const myRecipes: typeof recipes = [] // Vacío porque el usuario aún no publica recetas
const niveles = ["basico", "bronce", "plata", "oro", "platino"]

export default function PerfilPage() {
  const { state, nivel, puntosParaSiguiente, progresoPorcentaje } = useUser()
  const [activeTab, setActiveTab] = useState<"mis-recetas" | "favoritas" | "distintivos">("mis-recetas")

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Perfil parte de arriba */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center gap-5">
          {/* Avatar */}
          <Image
            src="https://i.pravatar.cc/150?img=5"
            alt="Usuario"
            width={100}
            height={100}
            className="w-20 h-20 rounded-full object-cover border-4 border-orange-100"
          />

          {/* Nombre, descripción y medallita */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              {/* Nombre y descripción */}
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-gray-900">Usuario Actual</h1>
                <p className="text-gray-500 text-sm">Aprendiz de cocina emocionada por comenzar</p>
              </div>

              {/* Nivel y medallita */}
              <div className="flex flex-col items-center gap-1">
                <Image
                  src={`/medallas/${nivel}.png`}
                  alt={nivel}
                  width={50}
                  height={50}
                />
              </div>
            </div>

            {/* Estadísticas */}
            <div className="flex items-center gap-6 mt-3">
              {[
                { label: "Recetas", value: myRecipes.length },
                { label: "Favoritas", value: favoriteRecipes.length },
                { label: "Likes Totales", value: 0 },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="text-xl font-bold text-orange-500">{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* carpetas */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab("mis-recetas")}
            className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "mis-recetas"
                ? "border-orange-500 text-orange-500"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Mis Recetas
          </button>
          <button
            onClick={() => setActiveTab("favoritas")}
            className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "favoritas"
                ? "border-orange-500 text-orange-500"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <Heart className="w-4 h-4" />
            Favoritas
          </button>
          <button
            onClick={() => setActiveTab("distintivos")}
            className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "distintivos"
                ? "border-orange-500 text-orange-500"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <Medal className="w-4 h-4" />
            Distintivos
          </button>
        </div>
      </div>

      {/* contenido */}
      {activeTab === "mis-recetas" && (
        <div>
          <h2 className="font-bold text-lg mb-4">Mis Recetas</h2>
          {myRecipes.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
              <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">Aún no has publicado ninguna receta</p>
              <Link href="/subir" className="text-orange-500 font-semibold text-sm hover:underline">
                Publica tu primera receta
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myRecipes.map((r) => (
                <RecipeCard key={r.id} {...r} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "favoritas" && (
        <div>
          <h2 className="font-bold text-lg mb-4">Recetas Favoritas</h2>
          {favoriteRecipes.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
              <Heart className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No tienes recetas favoritas aún</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteRecipes.map((r) => (
                <RecipeCard key={r.id} {...r} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "distintivos" && (
        <div>
          <h2 className="font-bold text-lg mb-4">Distintivos y Reputación</h2>

          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 flex flex-col md:flex-row gap-6">
            
            {/* Info de nivel y puntos */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">⭐</span>
                <span className="font-bold text-lg">{nivel} – Chef Aficionado</span>
              </div>

              <p className="text-gray-600 mb-3">Puntos acumulados: {state.puntos}</p>

              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div className="bg-orange-500 h-3 rounded-full" style={{ width: `${progresoPorcentaje}%` }}></div>
              </div>
              <p className="text-xs text-gray-500">Faltan {puntosParaSiguiente} puntos para el siguiente nivel</p>
            </div>

            {/* Medallas progresivas */}
            <div className="flex-1 flex flex-col items-center justify-center gap-3">
              <p className="font-bold mb-2">Medallas obtenidas</p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-end">
                {niveles.map((n) => {
                  const alcanzado = niveles.indexOf(n) <= niveles.indexOf(nivel)
                  return (
                    <div key={n} className="relative">
                      <Image
                        src={`/medallas/${n}.png`}
                        width={60}
                        height={60}
                        alt={n}
                        className={alcanzado ? "" : "opacity-30"}
                      />
                      {alcanzado && (
                        <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {niveles.indexOf(n) + 1}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}