import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar.jsx'
import Inicio from './components/sections/Inicio.jsx'
import Proyectos from './components/sections/Proyectos.jsx'
import Stack from './components/sections/Stack.jsx'
import SobreMi from './components/sections/SobreMi.jsx'
import Contacto from './components/sections/Contacto.jsx'
import Footer from './components/layout/Footer.jsx'
import NotFound from './components/layout/NotFound.jsx'
import GestorCookies from './components/legal/GestorCookies.jsx'
import GhostFibers from './components/background/GhostFibers.jsx'
import { AvisoLegal, PoliticaCookies, PoliticaPrivacidad } from './components/legal/TextosLegales.jsx'

const SECCIONES = [
  'inicio',
  'proyectos',
  'stack',
  'sobre-mi',
  'contacto',
  'aviso-legal',
  'politica-privacidad',
  'politica-cookies',
]
const NO_ENCONTRADA = 'no-encontrada'

const leerSeccion = () => {
  const base = import.meta.env.BASE_URL
  const ruta = window.location.pathname.replace(/index\.html$/, '')
  if (ruta !== base) return NO_ENCONTRADA

  const h = window.location.hash.replace('#', '')
  if (!h) return 'inicio'
  return SECCIONES.includes(h) ? h : NO_ENCONTRADA
}

export default function App() {
  const [seccion, setSeccion] = useState(leerSeccion)
  const [consentimiento, setConsentimiento] = useState({ decidido: false, tecnicas: true, terceros: false })
  const [abrirConfigCookies, setAbrirConfigCookies] = useState(false)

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

  const renderizarVista = () => {
    switch (seccion) {
      case 'inicio':
        return <Inicio />
      case 'proyectos':
        return <Proyectos />
      case 'stack':
        return <Stack />
      case 'sobre-mi':
        return (
          <SobreMi
            cookiesTerceros={consentimiento.terceros}
            alAbrirConfiguracionCookies={() => setAbrirConfigCookies(true)}
          />
        )
      case 'contacto':
        return <Contacto />
      case 'aviso-legal':
        return <AvisoLegal />
      case 'politica-privacidad':
        return <PoliticaPrivacidad />
      case 'politica-cookies':
        return <PoliticaCookies alAbrirConfiguracion={() => setAbrirConfigCookies(true)} />
      default:
        return <NotFound />
    }
  }

  const webBloqueada = !consentimiento.decidido || abrirConfigCookies

  return (
    <MotionConfig reducedMotion="user">
      <GestorCookies
        alCambiarConsentimiento={setConsentimiento}
        abrirConfiguracion={abrirConfigCookies}
        alCerrarConfiguracion={() => setAbrirConfigCookies(false)}
      />

      {/* Fondo global de fibras para toda la web */}
      <div
        aria-hidden="true"
        style={{ opacity: webBloqueada ? 0.12 : 0.48 }}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      >
        <GhostFibers
          glowColor="#B8C0CC"
          lineColor="#FFFFFF"
          secondaryColor="#6B7280"
          gradient="depth"
          layers={3}
          twist={1.1}
          threads={68}
          fiberStyle="dots"
          depthOfField={0.85}
          hoverEffect="focus"
          mouseStrength={0.85}
          brightness={1}
          glow={0.65}
          vignette={0.25}
          intro={true}
          mouseInteraction={true}
          pulseOnClick={true}
        />
      </div>

      <div
        aria-hidden={webBloqueada}
        inert={webBloqueada}
        className={`relative z-10 flex min-h-screen flex-col text-tinta transition-all duration-500 ${
          webBloqueada
            ? 'pointer-events-none select-none scale-[1.01] opacity-60 blur-[5px] saturate-110'
            : 'scale-100 opacity-100 blur-0'
        }`}
      >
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
              {renderizarVista()}
            </motion.div>
          </AnimatePresence>
        </main>
        <div className="relative z-10">
          <Footer alAbrirConfiguracionCookies={() => setAbrirConfigCookies(true)} />
        </div>
      </div>
    </MotionConfig>
  )
}