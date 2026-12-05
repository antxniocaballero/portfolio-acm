import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Atom, Boxes, Braces, Coffee, Code2, Database,
  GitBranch, LayoutTemplate, ListFilter, Smartphone, Wind,
} from 'lucide-react'
import { stackTecnologias, filtrosStack, etiquetasCategoria } from '../data.js'

const iconos = {
  Atom, Boxes, Braces, Coffee, Code2, Database,
  GitBranch, LayoutTemplate, Smartphone, Wind,
}

export default function Stack() {
  const [filtro, setFiltro] = useState('todas')

  const visibles =
    filtro === 'todas'
      ? stackTecnologias
      : stackTecnologias.filter((t) => t.categoria === filtro)

  const moverFoco = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <section onMouseMove={moverFoco} className="relative overflow-hidden bg-white py-16 dark:bg-[#0A0A0A] md:py-24">
      <div aria-hidden className="patron-puntos pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(500px circle at var(--x, 50%) var(--y, 50%), var(--spot), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="mb-12 flex flex-col gap-6 border-b border-black pb-6 dark:border-[#27272A] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="etiqueta text-zinc-500 dark:text-zinc-400">Tecnologías</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-zinc-100 md:text-5xl">
              <strong>Stack</strong> de programación
            </h2>
          </div>

          <div className="relative self-start md:self-auto">
            <ListFilter className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
            <select
              aria-label="Filtrar tecnologías por área"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="cursor-pointer appearance-none rounded-xl border border-black bg-white py-3 pl-11 pr-10 text-sm font-bold text-[#0A0A0A] outline-none focus:ring-2 focus:ring-black dark:border-zinc-500 dark:bg-[#121212] dark:text-zinc-100 dark:focus:ring-zinc-300"
            >
              {filtrosStack.map((f) => (
                <option key={f.valor} value={f.valor}>
                  {f.texto}
                </option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs">
              ▾
            </span>
          </div>
        </div>

        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibles.map((t) => {
              const Icono = iconos[t.icono]
              return (
                <motion.li
                  key={t.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-5 rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-300 hover:border-black dark:border-[#27272A] dark:bg-[#121212] dark:hover:border-zinc-500"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-zinc-100">
                      <Icono className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <span className="rounded-full bg-black px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white dark:bg-white dark:text-[#0A0A0A]">
                      {etiquetasCategoria[t.categoria]}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0A0A0A] dark:text-zinc-100">{t.nombre}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{t.descripcion}</p>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}