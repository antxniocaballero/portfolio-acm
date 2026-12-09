import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { proyectos } from '../data.js'

const esUrlSegura = (url) => typeof url === 'string' && /^https:\/\/[^\s]+$/i.test(url)

function ImagenProyecto({ src, alt }) {
  const [falla, setFalla] = useState(false)

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl border border-negro bg-beige dark:border-[#27272A] dark:bg-[#1C1C1F]">
      {!falla ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFalla(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
          <ImageIcon className="h-8 w-8 text-gris dark:text-zinc-400" strokeWidth={1.5} />
          <span className="text-sm font-bold">Captura del proyecto</span>
        </div>
      )}
    </div>
  )
}

export default function Proyectos() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-10 md:py-24">
      <div className="mb-12 border-b border-negro pb-6 dark:border-[#27272A]">
        <p className="etiqueta text-gris dark:text-zinc-400">Trabajo</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
          <strong>Proyectos</strong> seleccionados
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {proyectos.map((p) => (
          <article
            key={p.id}
            className="flex h-full flex-col gap-6 rounded-2xl border border-negro bg-blanco p-6 transition duration-300 hover:-translate-y-1 dark:border-[#27272A] dark:bg-[#121212] md:p-8"
          >
            <ImagenProyecto src={p.imagen} alt={`Captura de ${p.titulo}`} />

            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-bold leading-snug md:text-3xl">{p.titulo}</h3>
              <p className="text-base leading-relaxed text-gris dark:text-zinc-400">{p.descripcion}</p>
            </div>

            {esUrlSegura(p.github) && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="boton boton-primario mt-auto w-fit rounded-xl"
              >
                Ver repositorio ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}