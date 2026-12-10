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
    <section onMouseMove={moverFoco} className="relative overflow-hidden bg-papel py-16 md:py-24">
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
        <div className="cabecera-seccion flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="etiqueta">Tecnologías</p>
            <h2 className="titulo-seccion">
              Stack de programación
            </h2>
          </div>

          <div className="relative self-start md:self-auto">
            <ListFilter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-suave" />
            <select
              aria-label="Filtrar tecnologías por área"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="cursor-pointer appearance-none rounded-md border border-borde bg-crema py-2.5 pl-10 pr-10 font-mono text-xs font-medium text-tinta outline-none transition-colors hover:border-acento focus:border-acento focus:ring-1 focus:ring-acento"
            >
              {filtrosStack.map((f) => (
                <option key={f.valor} value={f.valor}>
                  {f.texto}
                </option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-tinta-suave">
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
                  className="tarjeta flex flex-col gap-5 p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-borde bg-arena text-tinta">
                      <Icono className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="chip-inverso">
                      {etiquetasCategoria[t.categoria]}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-tinta">{t.nombre}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-tinta-suave">{t.descripcion}</p>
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
