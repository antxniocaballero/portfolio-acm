import { useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { GMAIL_DESTINO, perfil } from '../../data.js'

const IconoGithub = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

const IconoLinkedin = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const etiquetas = {
  nombre: 'Nombre',
  apellidos: 'Apellidos',
  correo: 'Correo electrónico',
  asunto: 'Asunto o duda',
}

const limites = {
  nombre: 60,
  apellidos: 80,
  correo: 120,
  asunto: 1500,
}

const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const OBLIGATORIO = 'Campo obligatorio'

const limpiarTexto = (valor) => valor.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim()

const validar = (d) => {
  const e = {}
  Object.keys(etiquetas).forEach((k) => {
    const limpio = d[k].trim()
    if (!limpio) {
      e[k] = OBLIGATORIO
    } else if (limpio.length > limites[k]) {
      e[k] = `Máximo ${limites[k]} caracteres`
    }
  })
  if (!e.correo && !regexCorreo.test(d.correo.trim())) {
    e.correo = 'El formato del correo no es válido'
  }
  if (!d.privacidad) {
    e.privacidad = 'Debes aceptar la Política de Privacidad para continuar'
  }
  return e
}

const claseCampo = (error) => (error ? 'campo campo-error' : 'campo')

const tarjetaRed = 'tarjeta group flex items-center gap-4 p-5'

export default function Contacto() {
  const [datos, setDatos] = useState({ nombre: '', apellidos: '', correo: '', asunto: '', privacidad: false })
  const [errores, setErrores] = useState({})

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setDatos((d) => ({ ...d, [name]: type === 'checkbox' ? checked : value }))
    if (errores[name]) {
      setErrores((er) => {
        const nuevo = { ...er }
        delete nuevo[name]
        return nuevo
      })
    }
  }

  const enviar = (e) => {
    e.preventDefault()
    const nuevos = validar(datos)
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    const nombreSeguro = limpiarTexto(datos.nombre).replace(/[\r\n]+/g, ' ')
    const apellidosSeguro = limpiarTexto(datos.apellidos).replace(/[\r\n]+/g, ' ')
    const correoSeguro = limpiarTexto(datos.correo).replace(/[\r\n]+/g, '')
    const asuntoSeguro = limpiarTexto(datos.asunto)

    const nombreCompleto = `${nombreSeguro} ${apellidosSeguro}`
    const cuerpo = `${asuntoSeguro}\n\n—\nNombre: ${nombreCompleto}\nCorreo de contacto: ${correoSeguro}`
    const url =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(GMAIL_DESTINO)}` +
      `&su=${encodeURIComponent(`Contacto desde el portfolio: ${nombreCompleto}`)}` +
      `&body=${encodeURIComponent(cuerpo)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const hayObligatorios = Object.values(errores).includes(OBLIGATORIO)
  const camposFaltan = Object.keys(errores)
    .filter((k) => errores[k] === OBLIGATORIO && etiquetas[k])
    .map((k) => etiquetas[k])
    .join(', ')

  return (
    <section className="mx-auto max-w-300 px-5 py-16 md:px-10 md:py-24">
      <div className="cabecera-seccion">
        <p className="etiqueta">Sección de contacto</p>
        <h2 className="titulo-seccion">
          ¿Tienes alguna duda o interés? ¡Hablemos!
        </h2>
        <p className="mt-4 font-mono text-xs text-tinta-suave">
          <span className="text-error">* </span> Todos los campos son obligatorios
        </p>
      </div>

      <form
        onSubmit={enviar}
        noValidate
        className="tarjeta flex flex-col gap-6 p-6 text-tinta md:p-10"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="text-sm font-semibold text-tinta">
              Nombre <span className="text-error"> *</span>
            </label>
            <input
              id="nombre"
              name="nombre"
              autoComplete="given-name"
              maxLength={limites.nombre}
              value={datos.nombre}
              onChange={cambiar}
              required
              className={claseCampo(errores.nombre)}
            />
            {errores.nombre && <p className="font-mono text-xs font-medium text-error">{errores.nombre}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="apellidos" className="text-sm font-semibold text-tinta">
              Apellidos <span className="text-error"> *</span>
            </label>
            <input
              id="apellidos"
              name="apellidos"
              autoComplete="family-name"
              maxLength={limites.apellidos}
              value={datos.apellidos}
              onChange={cambiar}
              required
              className={claseCampo(errores.apellidos)}
            />
            {errores.apellidos && <p className="font-mono text-xs font-medium text-error">{errores.apellidos}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="correo" className="text-sm font-semibold text-tinta">
            Correo electrónico <span className="text-error"> *</span>
          </label>
          <input
            id="correo"
            type="email"
            name="correo"
            autoComplete="email"
            maxLength={limites.correo}
            value={datos.correo}
            onChange={cambiar}
            required
            className={claseCampo(errores.correo)}
          />
          {errores.correo && <p className="font-mono text-xs font-medium text-error">{errores.correo}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="asunto" className="text-sm font-semibold text-tinta">
            Asunto o duda <span className="text-error"> *</span>
          </label>
          <textarea
            id="asunto"
            name="asunto"
            rows={6}
            maxLength={limites.asunto}
            value={datos.asunto}
            onChange={cambiar}
            required
            className={`${claseCampo(errores.asunto)} resize-y`}
          />
          {errores.asunto && <p className="font-mono text-xs font-medium text-error">{errores.asunto}</p>}
        </div>

        {Object.keys(errores).length > 0 && (
          <p role="alert" className="rounded-md border border-error bg-arena/50 px-4 py-3 font-mono text-xs font-medium text-error">
            {hayObligatorios
              ? `Faltan por completar los campos obligatorios: ${camposFaltan}.`
              : 'Revisa los datos introducidos en el formulario.'}
          </p>
        )}

        <div className="flex flex-col gap-2">
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-tinta-suave">
            <input
              type="checkbox"
              name="privacidad"
              checked={datos.privacidad}
              onChange={cambiar}
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#B08968]"
            />
            <span>
              He leído y acepto la{' '}
              <a
                href="#politica-privacidad"
                className="font-semibold text-tinta underline decoration-acento underline-offset-4 hover:text-acento"
              >
                Política de Privacidad
              </a>{' '}
              y consiento el tratamiento de mis datos para gestionar mi consulta <span className="text-error"> *</span>
            </span>
          </label>
          {errores.privacidad && <p className="font-mono text-xs font-medium text-error">{errores.privacidad}</p>}
        </div>

        <div className="rounded-md border border-borde bg-papel/60 p-4 text-xs leading-relaxed text-tinta-suave">
          <p className="font-semibold text-tinta">Información básica sobre Protección de Datos (RGPD)</p>
          <p className="mt-1">
            <strong className="text-tinta">Responsable:</strong> {perfil.nombre}.{' '}
            <strong className="text-tinta">Finalidad:</strong> Atender y responder las consultas enviadas mediante correo electrónico.{' '}
            <strong className="text-tinta">Legitimación:</strong> Consentimiento del interesado.{' '}
            <strong className="text-tinta">Destinatarios:</strong> No se ceden datos a terceros, salvo obligación legal.{' '}
            <strong className="text-tinta">Derechos:</strong> Acceder, rectificar y suprimir los datos, así como otros derechos detallados en la{' '}
            <a href="#politica-privacidad" className="underline decoration-acento underline-offset-4 hover:text-tinta">
              Política de Privacidad
            </a>
          </p>
        </div>

        <div>
          <button type="submit" className="boton boton-primario px-8">
            Enviar
          </button>
        </div>
      </form>

      <div className="mt-16 flex flex-col gap-6 border-t border-borde pt-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-bold text-tinta">
            Contacta conmigo en las siguientes redes
          </p>
          <p className="max-w-md text-sm leading-relaxed text-tinta-suave">
            También puedes seguir mi código, proyectos abiertos o escribirme directamente a través de mis perfiles profesionales...
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a href={perfil.github} target="_blank" rel="noopener noreferrer" className={tarjetaRed}>
            <span className="flex h-11 w-11 items-center justify-center rounded-md border border-borde bg-arena text-tinta">
              <IconoGithub className="h-5 w-5" />
            </span>
            <span className="flex flex-col">
              <span className="font-semibold text-tinta">GitHub</span>
              <span className="font-mono text-xs text-tinta-suave">antxniocaballero</span>
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 text-tinta-suave transition-colors group-hover:text-tinta" />
          </a>

          <a href={perfil.linkedin} target="_blank" rel="noopener noreferrer" className={tarjetaRed}>
            <span className="flex h-11 w-11 items-center justify-center rounded-md border border-borde bg-arena text-tinta">
              <IconoLinkedin className="h-5 w-5" />
            </span>
            <span className="flex flex-col">
              <span className="font-semibold text-tinta">LinkedIn</span>
              <span className="font-mono text-xs text-tinta-suave">Antonio José Caballero Muñoz</span>
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 text-tinta-suave transition-colors group-hover:text-tinta" />
          </a>

          <a
            href="/CV_Antonio_Caballero.pdf"
            download="CV_Antonio_Caballero.pdf"
            className="boton boton-secundario py-5"
          >
            <Download className="h-4 w-4" />
            Descargar CV (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}