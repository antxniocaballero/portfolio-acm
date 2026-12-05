import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Inicio from './components/Inicio.jsx'
import Proyectos from './components/Proyectos.jsx'
import Stack from './components/Stack.jsx'
import SobreMi from './components/SobreMi.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import NotFound from './components/NotFound.jsx'

export const SECCIONES = ['inicio', 'proyectos', 'stack', 'sobre-mi', 'contacto']
const NO_ENCONTRADA = 'no-encontrada'

const leerSeccion = () => {
  const base = import.meta.env.BASE_URL
  const ruta = window.location.pathname.replace(/index\.html$/, '')
  if (ruta !== base) return NO_ENCONTRADA

  const h = window.location.hash.replace('#', '')
  if (!h) return 'inicio'
  return SECCIONES.includes(h) ? h : NO_ENCONTRADA
}

const vistas = {
  inicio: Inicio,
  proyectos: Proyectos,
  stack: Stack,
  'sobre-mi': SobreMi,
  contacto: Contacto,
  [NO_ENCONTRADA]: NotFound,
}

export default function App() {
  const [seccion, setSeccion] = useState(leerSeccion)

  useEffect(() => {
    const alCambiar = () => {
      setSeccion(leerSeccion())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', alCambiar)
    window.addEventListener('popstate', alCambiar)
    return () => {
      window.removeEventListener('hashchange', alCambiar)
      window.removeEventListener('popstate', alCambiar)
    }
  }, [])

  const Vista = vistas[seccion]

  return (
    <div className="flex min-h-screen flex-col bg-blanco text-negro dark:bg-[#0A0A0A] dark:text-zinc-100">
      <Navbar seccion={seccion} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={seccion}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Vista />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
