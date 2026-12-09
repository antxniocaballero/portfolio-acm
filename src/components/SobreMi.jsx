import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight, BookOpen, Briefcase, ChevronDown, Download, GraduationCap,
  Layers, MapPin, Monitor, Music, Pause, PenTool, Play, Sparkles, Terminal, Code2,
} from 'lucide-react'
import { bitacora, entorno, sobreMi } from '../data.js'

const iconos = {
  BookOpen, Briefcase, GraduationCap, Layers, MapPin, PenTool, Sparkles, Code2,
  Monitor, Terminal,
}

const ENTRADA = {
  initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-60px' },
}

const TARJETA =
  'rounded-2xl border border-[#E4E4E7] bg-white p-6 transition-colors duration-300 hover:border-black md:p-8 dark:border-[#27272A] dark:bg-[#121212] dark:hover:border-zinc-500'

function Tarjeta({ className = '', delay = 0, children }) {
  return (
    <motion.div
      {...ENTRADA}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`${TARJETA} ${className}`}
    >
      {children}
    </motion.div>
  )
}

// Barras animadas del reproductor. Solo se mueven cuando está "sonando".
function Ecualizador({ sonando }) {
  const alturas = [0.4, 0.9, 0.6, 1]
  return (
    <div className="flex h-8 items-end gap-1" aria-hidden="true">
      {alturas.map((_, i) => (
        <motion.span
          key={i}
          className="w-1.5 rounded-full bg-[#0A0A0A] dark:bg-zinc-100"
          initial={{ height: '30%' }}
          animate={
            sonando
              ? { height: ['30%', '100%', '40%', '80%', '30%'] }
              : { height: '30%' }
          }
          transition={
            sonando
              ? { duration: 1 + i * 0.15, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  )
}

function EntornoCard() {
  const [sonando, setSonando] = useState(false)
  const { musica } = entorno

  return (
    <Tarjeta className="md:col-span-6" delay={0.05}>
      <p className="etiqueta mb-6 text-zinc-500 dark:text-zinc-400">Mi entorno de trabajo</p>

      <div className="grid gap-8 md:grid-cols-2 md:gap-6">
        {/* Lado izquierdo · Configuración */}
        <div className="flex flex-col gap-6">
          {entorno.grupos.map((g) => {
            const Icono = iconos[g.icono]
            return (
              <div key={g.titulo} className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Icono className="h-4 w-4 text-[#0A0A0A] dark:text-zinc-100" strokeWidth={1.5} />
                  <h3 className="text-sm font-bold text-[#0A0A0A] dark:text-zinc-100">{g.titulo}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[#E4E4E7] bg-[#F3EFEA] px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-black dark:border-[#27272A] dark:bg-[#1C1C1F] dark:text-zinc-100 dark:hover:border-zinc-500"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Lado derecho · Música */}
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#E4E4E7] p-6 dark:border-[#27272A]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A0A0A] text-white dark:bg-white dark:text-[#0A0A0A]">
                <Music className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Música mientras programo
                </span>
                <span className="font-bold text-[#0A0A0A] dark:text-zinc-100">{musica.playlist}</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">{musica.genero}</span>
              </div>
            </div>
            <Ecualizador sonando={sonando} />
          </div>

          {musica.embedUrl ? (
            <iframe
              title={`Playlist ${musica.playlist} en Spotify`}
              src={musica.embedUrl}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups"
              className="h-20 w-full rounded-xl"
              allow="encrypted-media"
            />
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setSonando((s) => !s)}
                aria-pressed={sonando}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-zinc-200"
              >
                {sonando ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {sonando ? 'Pausar' : 'Reproducir'}
              </button>
              <a
                href={musica.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black px-4 py-2.5 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white dark:border-zinc-500 dark:text-zinc-100 dark:hover:bg-white dark:hover:text-[#0A0A0A]"
              >
                Abrir en Spotify
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </Tarjeta>
  )
}

function EntradaBitacora({ entrada, abierta, onAlternar }) {
  return (
    <div className="rounded-2xl border border-[#E4E4E7] bg-white transition-colors duration-300 hover:border-black dark:border-[#27272A] dark:bg-[#121212] dark:hover:border-zinc-500">
      <button
        type="button"
        onClick={onAlternar}
        aria-expanded={abierta}
        className="flex w-full items-start justify-between gap-4 p-6 text-left md:p-8"
      >
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {entrada.contexto}
          </span>
          <h3 className="text-lg font-bold leading-snug text-[#0A0A0A] dark:text-zinc-100 md:text-xl">
            {entrada.titulo}
          </h3>
          <div className="flex flex-wrap gap-2">
            {entrada.etiquetas.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#F3EFEA] px-3 py-1 text-xs font-semibold text-[#0A0A0A] dark:bg-[#1C1C1F] dark:text-zinc-100"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <motion.span
          animate={{ rotate: abierta ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] text-[#0A0A0A] dark:border-[#27272A] dark:text-zinc-100"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {abierta && (
          <motion.div
            key="detalle"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-5 px-6 pb-6 md:px-8 md:pb-8">
              <Bloque titulo="Problema" texto={entrada.problema} />
              <Bloque titulo="Solución" texto={entrada.solucion} />
              <Bloque titulo="Lo que aprendí" texto={entrada.aprendizaje} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Bloque({ titulo, texto }) {
  return (
    <div className="border-t border-[#E4E4E7] pt-4 dark:border-[#27272A]">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{titulo}</p>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{texto}</p>
    </div>
  )
}

function Bitacora() {
  const [abierta, setAbierta] = useState(null)

  return (
    <section className="mt-20">
      <div className="mb-10 border-b border-zinc-200 pb-6 dark:border-[#27272A]">
        <p className="etiqueta text-zinc-500 dark:text-zinc-400">Build in public</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-zinc-100 md:text-4xl">
          Bitácora técnica · <strong>Decisiones detrás del código</strong>
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {bitacora.map((entrada) => (
          <motion.div key={entrada.id} {...ENTRADA} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <EntradaBitacora
              entrada={entrada}
              abierta={abierta === entrada.id}
              onAlternar={() => setAbierta((actual) => (actual === entrada.id ? null : entrada.id))}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const mapaSrc = `https://www.google.com/maps?q=${encodeURIComponent(sobreMi.mapa.consulta)}&output=embed`

export default function SobreMi() {
  const experiencia = [...sobreMi.experiencia, ...sobreMi.practicas]

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-10 md:py-24">
      <div className="mb-12 border-b border-zinc-200 pb-6 dark:border-[#27272A]">
        <p className="etiqueta text-zinc-500 dark:text-zinc-400">Perfil de antxniocaballero</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-zinc-100 md:text-5xl">
          <strong>Información sobre mí</strong>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-6">
        {/* Bloque 1 · Presentación y CV */}
        <Tarjeta className="md:col-span-6">
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-lg">
            <p className="etiqueta text-zinc-500 dark:text-zinc-400">¿Quién soy?</p>
            {sobreMi.historia.map((texto, i) => (
              <p
                key={i}
                className={i === 0 ? 'text-lg font-bold text-[#0A0A0A] dark:text-zinc-100 md:text-xl' : ''}
              >
                {texto}
              </p>
            ))}
          </div>

          <a
            href="/CV_Antonio_Caballero.pdf"
            download="CV_Antonio_Caballero.pdf"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-black bg-white px-5 py-3 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white dark:border-zinc-500 dark:bg-[#0A0A0A] dark:text-zinc-100 dark:hover:bg-white dark:hover:text-[#0A0A0A]"
          >
            <Download className="h-4 w-4" />
            Descargar CV (PDF)
          </a>
        </Tarjeta>

        {/* Bloque 2 · Mapa a color */}
        <Tarjeta className="md:col-span-4" delay={0.05}>
          <p className="etiqueta mb-5 text-zinc-500 dark:text-zinc-400">Ubicación</p>
          <div className="relative h-72 overflow-hidden rounded-xl border border-[#E4E4E7] dark:border-[#27272A] md:h-80">
            <iframe
              title="Mapa del IES Ingeniero de la Cierva en Murcia"
              src={mapaSrc}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-[#0A0A0A]">
            <MapPin className="h-4 w-4" />
            {sobreMi.mapa.etiqueta}
          </div>
        </Tarjeta>

        {/* Bloque 3 · Formación */}
        <Tarjeta className="md:col-span-2" delay={0.1}>
          <p className="etiqueta mb-5 text-zinc-500 dark:text-zinc-400">Formación</p>
          <ol className="flex flex-col gap-6">
            {sobreMi.formacion.map((f) => {
              const Icono = iconos[f.icono]
              return (
                <li key={f.titulo} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#F3EFEA] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#1C1C1F] dark:text-zinc-100">
                    <Icono className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-bold leading-snug text-[#0A0A0A] dark:text-zinc-100">{f.titulo}</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{f.centro}</p>
                    <span className="w-fit rounded-full border border-black px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider dark:border-zinc-500">
                      {f.estado}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{f.descripcion}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Tarjeta>

        {/* Bloque 4 · Experiencia */}
        <Tarjeta className="md:col-span-6" delay={0.05}>
          <p className="etiqueta mb-6 text-zinc-500 dark:text-zinc-400">Experiencia y aprendizaje práctico</p>
          <div className="grid gap-4 md:grid-cols-3">
            {experiencia.map((e) => (
              <div
                key={e.titulo}
                className="flex flex-col gap-3 rounded-xl border border-[#E4E4E7] p-5 transition-colors duration-300 hover:border-black dark:border-[#27272A] dark:hover:border-zinc-500"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{e.tipo}</span>
                <h3 className="text-lg font-bold text-[#0A0A0A] dark:text-zinc-100">{e.titulo}</h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{e.descripcion}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {e.etiquetas.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#F3EFEA] px-3 py-1 text-xs font-semibold text-[#0A0A0A] dark:bg-[#1C1C1F] dark:text-zinc-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Tarjeta>

        {/* Bloque 5 · Qué estoy haciendo ahora */}
        <div className="md:col-span-6">
          <p className="etiqueta mb-4 px-1 text-zinc-500 dark:text-zinc-400">Qué estoy haciendo y aprendiendo ahora</p>
          <div className="grid gap-4 md:grid-cols-3">
            {sobreMi.ahora.map((a, i) => {
              const Icono = iconos[a.icono]
              return (
                <motion.div
                  key={a.titulo}
                  {...ENTRADA}
                  transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className={`${TARJETA} flex items-start gap-4`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-white dark:bg-white dark:text-[#0A0A0A]">
                    <Icono className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-bold leading-snug text-[#0A0A0A] dark:text-zinc-100">{a.titulo}</h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{a.texto}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bloque 6 · Mi entorno de trabajo */}
        <EntornoCard />
      </div>

      {/* Bloque 7 · Bitácora técnica */}
      <Bitacora />
    </section>
  )
}