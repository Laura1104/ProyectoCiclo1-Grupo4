"use client"
import { useState } from "react" //estados
import { Search } from "lucide-react" //icono lupita
import RecipeCard from "@/components/RecipeCard" //cards
import { recipes, categories } from "@/lib/data" //datos 

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("Todas")
  const [search, setSearch] = useState("") //lo que busca el usuario

  const filtered = recipes.filter((r) => { //filtro búsqueda
    const matchesCategory = activeCategory === "Todas" || r.category.toLowerCase() === activeCategory.toLowerCase() //si está en categoría TODAS muestar todo 
    const matchesSearch = //si la persona busca no me importe si está en mayuscula o minuscula
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch //muestro recetas que cumplan ambas cosas
  })
//Parte de arriba
  return (
    <div> 
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-16 text-white ">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Descubre y Comparte Recetas</h1>
          <p className="mb-8 text-lg text-orange-50">
            Una comunidad donde la pasión por la cocina se encuentra con la creatividad
          </p>
          <div className="relative mx-auto max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar recetas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)} //actualizo set search
              className="w-full rounded-lg border-0 py-3 pl-12 pr-4 text-gray-900 shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dentro del body tengo las categorpias con los botones */}
        <div className="flex items-center gap-2 flex-wrap mb-8"> 
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
                activeCategory === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-orange-400 hover:text-orange-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No se encontraron recetas</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
            {filtered.map((recipe) => ( //lleno recorriendo las recetas filtradas, por cada una creo tarjeta y la meto en el grid
              <RecipeCard key={recipe.id} {...recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
