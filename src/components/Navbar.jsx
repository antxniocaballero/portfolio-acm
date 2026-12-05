import { perfil } from '../data.js'
import ThemeToggle from './ThemeToggle.jsx'

const enlaces = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'stack', texto: 'Stack' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'contacto', texto: 'Contacto' },
]

export default function Navbar({ seccion }) {
  return (
    <header className="sticky top-0 z-40 border-b border-negro bg-blanco dark:border-[#27272A] dark:bg-[#0A0A0A]">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-4 md:px-10">
        <a href="#inicio" className="text-lg font-extrabold tracking-tight">
          {perfil.nombreCorto}
        </a>
        <div className="flex items-center gap-5 md:gap-8">
          <ul className="flex items-center gap-5 overflow-x-auto text-sm [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden">
            {enlaces.map((e) => {
              const activo = seccion === e.id
              return (
                <li key={e.id} className="shrink-0">
                  <a
                    href={`#${e.id}`}
                    aria-current={activo ? 'page' : undefined}
                    className={`enlace-subrayado pb-0.5 transition-colors ${
                      activo
                        ? 'font-bold'
                        : 'font-medium text-gris hover:text-negro dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {e.texto}
                  </a>
                </li>
              )
            })}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}