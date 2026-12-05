import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import FondoOndas from './FondoOndas.jsx'
import { perfil } from '../data.js'

const subida = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

const botonSecundario =
  'rounded-xl border border-black bg-white px-6 py-3.5 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white dark:border-zinc-500 dark:bg-[#0A0A0A] dark:text-zinc-100 dark:hover:bg-white dark:hover:text-[#0A0A0A]'

export default function Inicio() {
  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-[#0A0A0A]">
      <FondoOndas />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-[1200px] flex-col items-center justify-center px-5 py-20 text-center md:px-10">
        <motion.h1
          {...subida(0)}
          className="max-w-4xl text-balance text-5xl font-extrabold leading-[1.02] tracking-tight text-[#0A0A0A] dark:text-zinc-100 sm:text-6xl md:text-7xl"
        >
          Antonio José Caballero Muñoz
        </motion.h1>

        <motion.p {...subida(0.15)} className="mt-8 text-xl font-bold text-[#0A0A0A] dark:text-zinc-100 md:text-2xl">
          ¡Bienvenido a la web de antxniocaballero!
        </motion.p>

        <motion.p {...subida(0.25)} className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-lg">
          Desarrollo aplicaciones móviles, de escritorio y web, con especial interés en la experiencia del usuario
        </motion.p>

        <motion.div {...subida(0.35)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          
          <a href={perfil.github} target="_blank" rel="noreferrer" className={botonSecundario}>
            GitHub
          </a>
          
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-zinc-200"
          >
            Ver proyectos
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a href={perfil.linkedin} target="_blank" rel="noreferrer" className={botonSecundario}>
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  )
}