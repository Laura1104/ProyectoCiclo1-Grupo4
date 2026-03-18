import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Navbar"
import { UserProvider } from "@/lib/userContext" 

export const metadata: Metadata = {
  title: "Flavoria - Descubre y Comparte Recetas",
  description: "Una comunidad donde la pasión por la cocina se encuentra con la creatividad",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-surface min-h-screen font-mono">
        <UserProvider>      
          <Navbar />
          <main>{children}</main>
        </UserProvider>
      </body>
    </html>
  )
}