import { useState } from 'react'
import { ArrowUpRight, ImageIcon } from 'lucide-react'
import { proyectos } from '../data.js'

const esUrlSegura = (url) => typeof url === 'string' && /^https:\/\/[^\s]+$/i.test(url)

function ImagenProyecto({ src, alt }) {
  const [falla, setFalla] = useState(false)

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-md border border-borde bg-arena">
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
          <ImageIcon className="h-8 w-8 text-tinta-suave" strokeWidth={1.5} />
          <span className="font-mono text-xs font-medium text-tinta-suave">Captura del proyecto</span>
        </div>
      )}
    </div>
  )
}

export default function Proyectos() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-10 md:py-24">
      <div className="cabecera-seccion">
        <p className="etiqueta">Trabajo</p>
        <h2 className="titulo-seccion">
          Proyectos seleccionados
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {proyectos.map((p) => (
          <article
            key={p.id}
            className="tarjeta flex h-full flex-col gap-6 p-6 hover:-translate-y-0.5 md:p-8"
          >
            <ImagenProyecto src={p.imagen} alt={`Captura de ${p.titulo}`} />

            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-bold leading-snug tracking-tight text-tinta md:text-3xl">
                {p.titulo}
              </h3>
              <p className="text-base leading-relaxed text-tinta-suave">{p.descripcion}</p>
            </div>

            {esUrlSegura(p.github) && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="boton boton-primario mt-auto w-fit"
              >
                Ver repositorio
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
