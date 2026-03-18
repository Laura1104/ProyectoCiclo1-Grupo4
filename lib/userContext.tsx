"use client"
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react"

const NIVELES = [
  { nombre: "basico",  minPuntos: 0   },
  { nombre: "bronce",  minPuntos: 50  },
  { nombre: "plata",   minPuntos: 120 },
  { nombre: "oro",     minPuntos: 300 },
  { nombre: "platino", minPuntos: 600 },
]

const DISTINTIVOS = [
  { id: "primer_hilo", label: "Primer hilo",       condicion: (s: UserState) => s.hilos >= 1           },
  { id: "comentador",  label: "Comentador activo", condicion: (s: UserState) => s.comentarios >= 5     },
  { id: "popular",     label: "Popular",           condicion: (s: UserState) => s.likesRecibidos >= 10 },
  { id: "colaborador", label: "Colaborador",       condicion: (s: UserState) => s.hilos >= 5           },
]

type UserState = {
  puntos: number
  hilos: number
  comentarios: number
  likesRecibidos: number
  distintivos: string[]
}

type UserContextType = {
  state: UserState
  nivel: string
  puntosParaSiguiente: number
  progresoPorcentaje: number
  agregarPuntos: (accion: "hilo" | "like" | "comentario") => void
  sesion: boolean
  toggleSesion: () => void
  rol: "foodie" | "pro_curious" | "chef"
  setRol: (rol: "foodie" | "pro_curious" | "chef") => void

}

const defaultState: UserState = {
  puntos: 0,
  hilos: 0,
  comentarios: 0,
  likesRecibidos: 0,
  distintivos: [],
}

const UserContext = createContext<UserContextType | null>(null)

function calcularNivel(puntos: number) {
  for (let i = NIVELES.length - 1; i >= 0; i--) {
    if (puntos >= NIVELES[i].minPuntos) return NIVELES[i].nombre
  }
  return "basico"
}

function calcularProgreso(puntos: number) {
  const idxActual = [...NIVELES].reverse().findIndex((n) => puntos >= n.minPuntos)
  const nivelIdx = NIVELES.length - 1 - idxActual
  const siguiente = NIVELES[nivelIdx + 1]
  const actual = NIVELES[nivelIdx]
  if (!siguiente) return { falta: 0, porcentaje: 100 }
  const falta = siguiente.minPuntos - puntos
  const porcentaje = Math.round(((puntos - actual.minPuntos) / (siguiente.minPuntos - actual.minPuntos)) * 100)
  return { falta, porcentaje }
}

function actualizarDistintivos(state: UserState): string[] {
  return DISTINTIVOS.filter((d) => d.condicion(state)).map((d) => d.id)
}

function getSnapshot() {
  return localStorage.getItem("userState")
}

function getServerSnapshot() {
  return null
}

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [rol, setRol] = useState<"foodie" | "pro_curious" | "chef">("foodie")
  const [sesion, setSesion] = useState(false)
  const toggleSesion = () => setSesion((prev) => !prev)

  const [state, setState] = useState<UserState>(defaultState)

  const stored = useSyncExternalStore(
    () => () => {},
    getSnapshot,
    getServerSnapshot,
  )

  const activeState: UserState = stored ? JSON.parse(stored) : defaultState

  useEffect(() => {
    localStorage.setItem("userState", JSON.stringify(state))
  }, [state])

  const agregarPuntos = (accion: "hilo" | "like" | "comentario") => {
    const PUNTOS = { hilo: 10, like: 5, comentario: 3 }
    setState((prev) => {
      const next: UserState = {
        ...prev,
        puntos:         prev.puntos + PUNTOS[accion],
        hilos:          accion === "hilo"       ? prev.hilos + 1          : prev.hilos,
        comentarios:    accion === "comentario" ? prev.comentarios + 1    : prev.comentarios,
        likesRecibidos: accion === "like"        ? prev.likesRecibidos + 1 : prev.likesRecibidos,
      }
      next.distintivos = actualizarDistintivos(next)
      return next
    })
  }

  const nivel = calcularNivel(activeState.puntos)
  const { falta, porcentaje } = calcularProgreso(activeState.puntos)

  return (
    <UserContext.Provider value={{
      state: activeState,
      nivel,
      puntosParaSiguiente: falta,
      progresoPorcentaje: porcentaje,
      agregarPuntos,
      sesion,
      toggleSesion,
      rol,
      setRol,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error("useUser debe usarse dentro de UserProvider")
  return ctx
}