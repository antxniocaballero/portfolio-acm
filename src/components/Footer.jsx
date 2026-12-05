import { perfil } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-negro dark:border-[#27272A]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-xs font-bold md:flex-row md:items-center md:justify-between md:px-10">
        <span>© {new Date().getFullYear()} {perfil.nombre}</span>
        <span className="text-gris dark:text-zinc-400">{perfil.titulo} · {perfil.ubicacion}</span>
      </div>
    </footer>
  )
}