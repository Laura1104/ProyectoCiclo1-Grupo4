"use client"
import Link from "next/link" //para navegar sin recargar la pagina
import { usePathname } from "next/navigation"
import { Home, Video, TrendingUp, PlusCircle, MessageSquare, User, ChefHat, Calendar } from "lucide-react"
import { useUser } from "@/lib/userContext"

//href: a dónde va, label: texto, icon:icono
const navItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/videos", label: "Videos", icon: Video },
  { href: "/tendencias", label: "Tendencias", icon: TrendingUp },
  { href: "/subir", label: "Subir", icon: PlusCircle },
  { href: "/foros", label: "Foros", icon: MessageSquare },
  { href: "/perfil", label: "Perfil", icon: User },
  { href: "/eventos", label: "Eventos", icon: Calendar },
]

export default function Navbar() {
  const { sesion, toggleSesion, rol, setRol } = useUser()
  const pathname = usePathname() //si estoy en /videos el pathname= '/videos'

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo y nombre */}
        <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 text-lg">
          <ChefHat className="w-6 h-6 text-orange-500" />
          Flavoria
        </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1 md:gap-2">
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                    ? "bg-orange-50 text-orange-500"
                    : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              )
            })}
          </div>

          {sesion && (
            <select
              value={rol}
              onChange={(e) => setRol(e.target.value as "foodie" | "pro_curious" | "chef")}
              className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600"
            >
              <option value="foodie">Foodie</option>
              <option value="pro_curious">Pro Curious</option>
              <option value="chef">Chef</option>
            </select>
          )}

          <button
            onClick={toggleSesion}
            className={`ml-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
              sesion
                ? "bg-orange-500 text-white hover:bg-orange-600"
                : "border border-orange-500 text-orange-500 hover:bg-orange-50"
            }`}
          >
            {sesion ? "Cerrar sesión" : "Iniciar sesión"}
          </button>
        </div>
      </div>
    </nav>
  )
}
