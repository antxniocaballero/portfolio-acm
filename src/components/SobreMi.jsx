import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen, Briefcase, ChevronDown, Download, GraduationCap,
  Layers, MapPin, Monitor, PenTool, Sparkles, Terminal, Code2,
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

const TARJETA = 'tarjeta p-6 md:p-8'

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

function EntornoCard() {
  return (
    <Tarjeta className="md:col-span-6" delay={0.05}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <p className="etiqueta">Mi entorno de trabajo</p>
        <span className="font-mono text-xs text-tinta-suave">
          {entorno.grupos.length} áreas · uso diario
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {entorno.grupos.map((g, idx) => {
          const Icono = iconos[g.icono]
          return (
            <div
              key={g.titulo}
              className="flex flex-col gap-4 rounded-md border border-borde bg-papel/60 p-5 transition-colors duration-200 hover:border-acento"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-borde bg-arena text-tinta">
                    <Icono className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <h3 className="text-base font-bold tracking-tight text-tinta">{g.titulo}</h3>
                </div>
                <span className="font-mono text-xs text-acento">0{idx + 1}</span>
              </div>

              <ul className="divide-y divide-borde">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 py-2.5 font-mono text-xs leading-relaxed text-tinta-suave first:pt-0 last:pb-0"
                  >
                    <span aria-hidden="true" className="text-acento">/</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Tarjeta>
  )
}

function EntradaBitacora({ entrada, abierta, onAlternar }) {
  return (
    <div className="tarjeta">
      <button
        type="button"
        onClick={onAlternar}
        aria-expanded={abierta}
        className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left md:p-8"
      >
        <div className="flex flex-col gap-3">
          <span className="etiqueta">
            {entrada.contexto}
          </span>
          <h3 className="text-lg font-bold leading-snug tracking-tight text-tinta md:text-xl">
            {entrada.titulo}
          </h3>
          <div className="flex flex-wrap gap-2">
            {entrada.etiquetas.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
        <motion.span
          animate={{ rotate: abierta ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-borde bg-papel text-tinta"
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
    <div className="border-t border-borde pt-4">
      <p className="etiqueta mb-2">{titulo}</p>
      <p className="text-sm leading-relaxed text-tinta-suave">{texto}</p>
    </div>
  )
}

function Bitacora() {
  const [abierta, setAbierta] = useState(null)

  return (
    <section className="mt-20">
      <div className="cabecera-seccion mb-10">
        <p className="etiqueta">Build in public</p>
        <h2 className="titulo-seccion text-3xl md:text-4xl">
          Bitácora técnica · Decisiones detrás del código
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

export default function SobreMi({ cookiesTerceros = false, alAbrirConfiguracionCookies }) {
  const experiencia = [...sobreMi.experiencia, ...sobreMi.practicas]

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-10 md:py-24">
      <div className="cabecera-seccion">
        <p className="etiqueta">Perfil de antxniocaballero</p>
        <h2 className="titulo-seccion">
          Información sobre mí
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-6">
        {/* Bloque 1 · Presentación y CV */}
        <Tarjeta className="md:col-span-6">
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-tinta-suave md:text-lg">
            <p className="etiqueta">¿Quién soy?</p>
            {sobreMi.historia.map((texto, i) => (
              <p
                key={i}
                className={i === 0 ? 'text-lg font-semibold leading-snug text-tinta md:text-xl' : ''}
              >
                {texto}
              </p>
            ))}
          </div>

          <a
            href="/CV_Antonio_Caballero.pdf"
            download="CV_Antonio_Caballero.pdf"
            className="boton boton-secundario mt-8"
          >
            <Download className="h-4 w-4" />
            Descargar CV (PDF)
          </a>
        </Tarjeta>

        {/* Bloque 2 · Mapa a color */}
        <Tarjeta className="md:col-span-4" delay={0.05}>
          <p className="etiqueta mb-5">Ubicación</p>
          <div className="relative h-72 overflow-hidden rounded-md border border-borde md:h-80">
            {cookiesTerceros ? (
              <iframe
                title="Mapa del IES Ingeniero de la Cierva en Murcia"
                src={mapaSrc}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-popups"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 bg-arena/60 p-6 text-center">
                <MapPin className="h-7 w-7 text-acento" strokeWidth={1.6} />
                <p className="max-w-md text-sm font-semibold text-tinta">
                  Mapa interactivo bloqueado por privacidad
                </p>
                <p className="max-w-md text-xs leading-relaxed text-tinta-suave">
                  Para evitar el envío de datos y cookies de terceros a Google Maps sin tu permiso, este mapa está desactivado.
                </p>
                <button
                  type="button"
                  onClick={alAbrirConfiguracionCookies}
                  className="boton boton-secundario mt-1 py-2 text-xs"
                >
                  Activar cookies de terceros
                </button>
              </div>
            )}
          </div>
          <div className="chip-inverso mt-5 gap-2 px-3.5 py-2 normal-case tracking-normal text-xs">
            <MapPin className="h-4 w-4" />
            {sobreMi.mapa.etiqueta}
          </div>
        </Tarjeta>

        {/* Bloque 3 · Formación */}
        <Tarjeta className="md:col-span-2" delay={0.1}>
          <p className="etiqueta mb-5">Formación</p>
          <ol className="flex flex-col gap-6">
            {sobreMi.formacion.map((f) => {
              const Icono = iconos[f.icono]
              return (
                <li key={f.titulo} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-borde bg-arena text-tinta">
                    <Icono className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-semibold leading-snug text-tinta">{f.titulo}</h3>
                    <p className="text-sm text-tinta-suave">{f.centro}</p>
                    <span className="w-fit rounded-sm border border-borde bg-arena px-2.5 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-wider text-tinta-suave">
                      {f.estado}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-tinta-suave">{f.descripcion}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Tarjeta>

        {/* Bloque 4 · Experiencia */}
        <Tarjeta className="md:col-span-6" delay={0.05}>
          <p className="etiqueta mb-6">Experiencia y aprendizaje práctico</p>
          <div className="grid gap-4 md:grid-cols-3">
            {experiencia.map((e) => (
              <div
                key={e.titulo}
                className="flex flex-col gap-3 rounded-md border border-borde bg-papel/60 p-5 transition-colors duration-200 hover:border-acento"
              >
                <span className="etiqueta">{e.tipo}</span>
                <h3 className="text-lg font-bold tracking-tight text-tinta">{e.titulo}</h3>
                <p className="text-sm leading-relaxed text-tinta-suave">{e.descripcion}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {e.etiquetas.map((t) => (
                    <span key={t} className="chip">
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
          <p className="etiqueta mb-4 px-1">Qué estoy haciendo y aprendiendo ahora</p>
          <div className="grid gap-4 md:grid-cols-3">
            {sobreMi.ahora.map((a, i) => {
              const Icono = iconos[a.icono]
              return (
                <motion.div
                  key={a.titulo}
                  {...ENTRADA}
                  transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className={`${TARJETA} flex items-start gap-4`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-borde bg-arena text-tinta">
                    <Icono className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-semibold leading-snug text-tinta">{a.titulo}</h3>
                    <p className="text-sm leading-relaxed text-tinta-suave">{a.texto}</p>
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