import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import LightTunnel from './LightTunnel.jsx'
import { perfil, proyectos } from '../data.js'

const entrada = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
})

const esUrlSegura = (url) => typeof url === 'string' && /^https:\/\/[^\s]+$/i.test(url)

const destacados = proyectos.slice(0, 3)

export default function Inicio() {
  return (
    <section className="relative isolate overflow-hidden bg-papel">
      {/* Animación WebGL2 de fondo en tonos café cálidos */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <LightTunnel
          cableColor="#8C6447"
          pulseColor="#D4A373"
          tunnelColor="#5C3D28"
          tunnelOpacity={0.16}
          speed={0.07}
          flowDirection="inward"
          pulseSpeed={1.3}
          pulseLength={0.3}
          pulseBlend={0.65}
          pulseWidth={0.9}
          pulseDensity={0.42}
          cableCount={44}
          thickness={0.32}
          rimWidth={0.15}
          waviness={0.35}
          sway={0.4}
          bend={0.45}
          size={1.05}
          centerX={0.18}
          centerY={0.05}
          glow={0.55}
          fadeNear={0.65}
          fadeFar={1.85}
          brightness={0.42}
          opacity={0.55}
          grain
          grainIntensity={0.03}
          mouseInteraction
          mouseStrength={0.08}
          clickSurge
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-papel/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 py-14 md:px-10 md:py-20">
        {/* Bloque principal: presentación directa */}
        <motion.div {...entrada(0)} className="flex flex-col items-start border-b border-borde pb-14">
          <p className="etiqueta">
            {perfil.titulo} · {perfil.ubicacion}
          </p>

          <h1 className="mt-4 max-w-5xl text-balance text-4xl font-bold leading-[1.06] tracking-tight text-tinta sm:text-5xl md:text-6xl">
            {perfil.nombre}
          </h1>

          <p className="mt-6 max-w-4xl text-base leading-[1.7] tracking-[0.005em] text-tinta-suave md:text-lg">
            Estudiante de 2º de Desarrollo de Aplicaciones Multiplataforma. Construyo aplicaciones
            Android, software de escritorio en Python y Java, e interfaces web en React conectadas
            a bases de datos reales, cuidando la claridad y la experiencia de uso.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#proyectos" className="boton boton-primario">
              Explorar proyectos
              <ArrowRight className="h-4 w-4" />
            </a>

            <a href="#contacto" className="boton boton-secundario">
              Contactar
            </a>

            <a
              href={perfil.github}
              target="_blank"
              rel="noopener noreferrer"
              className="boton boton-secundario"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={perfil.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="boton boton-secundario"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Acceso directo a proyectos destacados */}
        <motion.div {...entrada(0.18)} className="pt-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="etiqueta">Acceso directo</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-tinta md:text-3xl">
                Proyectos destacados
              </h2>
            </div>

            <a
              href="#proyectos"
              className="enlace-subrayado inline-flex items-center gap-1.5 font-mono text-xs font-medium text-tinta-suave transition-colors hover:text-tinta"
            >
              Ver los {proyectos.length} proyectos
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {destacados.map((p, idx) => (
              <article key={p.id} className="tarjeta flex h-full flex-col justify-between gap-5 p-6">
                <div>
                  <span className="font-mono text-xs text-acento">0{idx + 1}</span>
                  <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-tinta">
                    {p.titulo}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-tinta-suave">
                    {p.descripcion}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-borde pt-4">
                  <a
                    href="#proyectos"
                    className="enlace-subrayado font-mono text-xs font-medium text-tinta-suave transition-colors hover:text-tinta"
                  >
                    Ver ficha
                  </a>

                  {esUrlSegura(p.github) && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-tinta transition-colors hover:text-acento"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
