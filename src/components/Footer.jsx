import { perfil } from '../data.js'

const ANIO = new Date().getFullYear()

export default function Footer({ alAbrirConfiguracionCookies }) {
  return (
    <footer className="border-t border-borde bg-crema">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-6 font-mono text-xs font-normal text-tinta md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex flex-col gap-1">
          <span>© {ANIO} {perfil.nombre}</span>
          <span className="text-tinta-suave">{perfil.titulo} · {perfil.ubicacion}</span>
        </div>

        <nav aria-label="Enlaces legales" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-tinta-suave">
          <a href="#aviso-legal" className="enlace-subrayado transition-colors hover:text-tinta">
            Aviso Legal
          </a>
          <a href="#politica-privacidad" className="enlace-subrayado transition-colors hover:text-tinta">
            Política de Privacidad
          </a>
          <a href="#politica-cookies" className="enlace-subrayado transition-colors hover:text-tinta">
            Política de Cookies
          </a>
          <button
            type="button"
            onClick={alAbrirConfiguracionCookies}
            className="enlace-subrayado cursor-pointer text-left transition-colors hover:text-tinta"
          >
            Configurar cookies
          </button>
        </nav>
      </div>
    </footer>
  )
}