import { useEffect, useState } from 'react'
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react'

const STORAGE_KEY = 'acm_cookie_consent_v1'

const esRastreadorSEO = () => {
  if (typeof navigator === 'undefined') return false
  return /Googlebot|Google-InspectionTool|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebot|ia_archiver|Lighthouse/i.test(
    navigator.userAgent
  )
}

export default function GestorCookies({ alCambiarConsentimiento, abrirConfiguracion, alCerrarConfiguracion }) {
  const [estado, setEstado] = useState(() => {
    if (esRastreadorSEO()) {
      return { decidido: true, tecnicas: true, terceros: false, fecha: null }
    }
    try {
      const guardado = localStorage.getItem(STORAGE_KEY)
      if (guardado) {
        const parsed = JSON.parse(guardado)
        if (typeof parsed.decidido === 'boolean') return parsed
      }
    } catch {
      // Ignorar errores de almacenamiento
    }
    return { decidido: false, tecnicas: true, terceros: false, fecha: null }
  })

  const [vistaPanel, setVistaPanel] = useState(false)
  const [tercerosTemp, setTercerosTemp] = useState(estado.terceros)

  useEffect(() => {
    alCambiarConsentimiento?.(estado)
  }, [estado, alCambiarConsentimiento])

  useEffect(() => {
    if (abrirConfiguracion) {
      setTercerosTemp(estado.terceros)
      setVistaPanel(true)
    }
  }, [abrirConfiguracion, estado.terceros])

  const mostrarMuro = !estado.decidido || abrirConfiguracion

  useEffect(() => {
    if (mostrarMuro) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mostrarMuro])

  const guardarDecision = (aceptarTerceros) => {
    const nuevo = {
      decidido: true,
      tecnicas: true,
      terceros: Boolean(aceptarTerceros),
      fecha: new Date().toISOString(),
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevo))
    } catch {
      // Fallback en memoria si el navegador bloquea localStorage
    }
    setEstado(nuevo)
    setVistaPanel(false)
    alCerrarConfiguracion?.()
  }

  if (!mostrarMuro) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-cookies"
      className="fixed inset-0 z-50 flex items-end justify-center bg-papel/60 p-3 backdrop-blur-[6px] sm:items-center sm:p-4"
    >
      <div className="tarjeta relative flex max-h-[92dvh] w-full max-w-2xl flex-col gap-5 overflow-y-auto border-borde-fuerte bg-crema/95 p-5 shadow-2xl backdrop-blur-md sm:gap-6 sm:p-6 md:p-8">
        <div className="flex items-start justify-between gap-3 border-b border-borde pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-borde bg-arena text-acento sm:h-10 sm:w-10">
              <Cookie className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <div>
              <p className="etiqueta">Cumplimiento RGPD - LSSI-CE</p>
              <h2 id="titulo-cookies" className="text-lg font-bold tracking-tight text-tinta sm:text-xl md:text-2xl">
                Configuración de privacidad y cookies
              </h2>
            </div>
          </div>

          {estado.decidido && abrirConfiguracion && (
            <button
              type="button"
              onClick={() => {
                setVistaPanel(false)
                alCerrarConfiguracion?.()
              }}
              aria-label="Cerrar panel de cookies"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-borde bg-papel text-tinta-suave hover:border-acento hover:text-tinta"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!vistaPanel ? (
          <>
            <div className="space-y-3 text-xs leading-relaxed text-tinta-suave sm:text-sm">
              <p>
                Este sitio web utiliza almacenamiento local técnico estrictamente necesario para guardar tus preferencias de privacidad y garantizar el funcionamiento básico de la navegación
              </p>
              <p>
                Adicionalmente, en la sección <strong className="text-tinta">«Sobre mí»</strong> se incluye un mapa interactivo proporcionado por <strong className="text-tinta">Google Maps</strong>, el cual puede establecer cookies de terceros y transferir datos técnicos (como tu dirección IP) a Google únicamente si otorgas tu consentimiento expreso. Si rechazas o no aceptas las cookies de terceros, el mapa permanecerá bloqueado y podrás seguir navegando con normalidad
              </p>
              <p className="text-xs">
                Consulta todos los detalles en nuestra{' '}
                <a
                  href="#politica-cookies"
                  onClick={() => {
                    if (!estado.decidido) guardarDecision(false)
                    else alCerrarConfiguracion?.()
                  }}
                  className="underline decoration-acento underline-offset-4 hover:text-tinta"
                >
                  Política de Cookies
                </a>
                ,{' '}
                <a
                  href="#politica-privacidad"
                  onClick={() => {
                    if (!estado.decidido) guardarDecision(false)
                    else alCerrarConfiguracion?.()
                  }}
                  className="underline decoration-acento underline-offset-4 hover:text-tinta"
                >
                  Política de Privacidad
                </a>{' '}
                y{' '}
                <a
                  href="#aviso-legal"
                  onClick={() => {
                    if (!estado.decidido) guardarDecision(false)
                    else alCerrarConfiguracion?.()
                  }}
                  className="underline decoration-acento underline-offset-4 hover:text-tinta"
                >
                  Aviso Legal
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-3 sm:pt-2">
              <button
                type="button"
                onClick={() => {
                  setTercerosTemp(estado.terceros)
                  setVistaPanel(true)
                }}
                className="boton boton-secundario w-full justify-center sm:mr-auto sm:w-auto"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Configurar
              </button>

              <button
                type="button"
                onClick={() => guardarDecision(false)}
                className="boton boton-secundario w-full justify-center sm:w-auto"
              >
                Rechazar no esenciales
              </button>

              <button
                type="button"
                onClick={() => guardarDecision(true)}
                className="boton boton-primario w-full justify-center sm:w-auto"
              >
                Aceptar todas
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-3 sm:space-y-4">
              <div className="rounded-md border border-borde bg-papel/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-acento" />
                    <h3 className="text-sm font-bold text-tinta">Cookies técnicas o necesarias</h3>
                  </div>
                  <span className="chip-inverso">Siempre activas</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-tinta-suave">
                  Permiten recordar tu elección sobre el consentimiento de cookies mediante almacenamiento local (localStorage) y asegurar la correcta visualización de la web. Están exentas del deber de consentimiento según el art. 22.2 de la LSSI-CE
                </p>
              </div>

              <div className="rounded-md border border-borde bg-papel/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-tinta">Cookies de terceros y contenido incrustado (Google Maps)</h3>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={tercerosTemp}
                      onChange={(e) => setTercerosTemp(e.target.checked)}
                      className="h-4 w-4 accent-[#B08968]"
                    />
                    <span className="font-mono text-xs text-tinta">{tercerosTemp ? 'Activadas' : 'Desactivadas'}</span>
                  </label>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-tinta-suave">
                  Habilitan la carga del mapa interactivo de Google Maps en la sección «Sobre mí». Al activarse, Google LLC puede instalar cookies técnicas/analíticas propias y tratar tu dirección IP conforme a su política de privacidad
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-borde pt-4 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => setVistaPanel(false)}
                className="boton boton-secundario w-full justify-center sm:mr-auto sm:w-auto"
              >
                Volver
              </button>
              <button
                type="button"
                onClick={() => guardarDecision(false)}
                className="boton boton-secundario w-full justify-center sm:w-auto"
              >
                Rechazar todas
              </button>
              <button
                type="button"
                onClick={() => guardarDecision(tercerosTemp)}
                className="boton boton-primario w-full justify-center sm:w-auto"
              >
                Guardar preferencias
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}