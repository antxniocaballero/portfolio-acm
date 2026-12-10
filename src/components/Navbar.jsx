import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { perfil } from '../data.js'

const enlaces = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'stack', texto: 'Stack' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'contacto', texto: 'Contacto' },
]

export default function Navbar({ seccion }) {
  const [abiertoEnSeccion, setAbiertoEnSeccion] = useState(null)
  const abierto = abiertoEnSeccion === seccion

  return (
    <header className="sticky top-0 z-40 border-b border-borde/80 bg-crema/65 backdrop-blur-lg transition-colors">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 md:px-10"
      >
        <a href="#inicio" className="font-mono text-base font-semibold tracking-tight text-tinta">
          {perfil.nombreCorto}
        </a>

        {/* Navegación de escritorio */}
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {enlaces.map((e) => {
            const activo = seccion === e.id
            return (
              <li key={e.id}>
                <a
                  href={`#${e.id}`}
                  aria-current={activo ? 'page' : undefined}
                  className={`pb-1 transition-colors ${
                    activo
                      ? 'border-b border-acento font-semibold text-tinta'
                      : 'enlace-subrayado font-medium text-tinta-suave hover:text-tinta'
                  }`}
                >
                  {e.texto}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Botón de menú móvil */}
        <button
          type="button"
          onClick={() => setAbiertoEnSeccion((actual) => (actual === seccion ? null : seccion))}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-borde bg-papel/80 px-3 py-1.5 font-mono text-xs font-medium text-tinta backdrop-blur-sm transition-colors hover:border-acento md:hidden"
        >
          {abierto ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>{abierto ? 'Cerrar' : 'Menú'}</span>
        </button>
      </nav>

      {/* Panel desplegable móvil: muestra todos los enlaces sin recortes */}
      {abierto && (
        <div id="menu-movil" className="border-t border-borde/80 bg-crema/85 px-5 py-3 backdrop-blur-lg md:hidden">
          <ul className="flex flex-col divide-y divide-borde">
            {enlaces.map((e) => {
              const activo = seccion === e.id
              return (
                <li key={e.id}>
                  <a
                    href={`#${e.id}`}
                    aria-current={activo ? 'page' : undefined}
                    onClick={() => setAbiertoEnSeccion(null)}
                    className={`flex items-center justify-between py-3 text-sm transition-colors ${
                      activo ? 'font-semibold text-tinta' : 'font-medium text-tinta-suave hover:text-tinta'
                    }`}
                  >
                    <span>{e.texto}</span>
                    {activo && <span className="font-mono text-xs text-acento">●</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}