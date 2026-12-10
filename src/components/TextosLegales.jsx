import { perfil, GMAIL_DESTINO } from '../data.js'

const FECHA_ACTUALIZACION = 'Diciembre de 2026'

export function AvisoLegal() {
  return (
    <section className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 md:px-10 md:py-24">
      <div className="cabecera-seccion">
        <p className="etiqueta">Información legal · LSSI-CE</p>
        <h1 className="titulo-seccion">Aviso Legal</h1>
        <p className="mt-3 font-mono text-xs text-tinta-suave">Última actualización: {FECHA_ACTUALIZACION}</p>
      </div>

      <div className="tarjeta space-y-6 p-5 text-sm leading-relaxed text-tinta-suave sm:p-7 md:space-y-8 md:p-10 md:text-base">
        <div className="space-y-3">
          <h2 className="text-base font-bold text-tinta sm:text-lg">1 - Datos identificativos del titular (Art. 10 LSSI-CE)</h2>
          <p>
            En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se ponen a disposición de los usuarios los siguientes datos identificativos del titular de este sitio web:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 break-words">
            <li><strong className="text-tinta">Titular:</strong> {perfil.nombre}</li>
            <li><strong className="text-tinta">Actividad:</strong> Portfolio personal y académico de desarrollo de software multiplataforma y web (sin actividad comercial directa ni venta online)</li>
            <li><strong className="text-tinta">Ubicación:</strong> {perfil.ubicacion}</li>
            <li><strong className="text-tinta">Correo electrónico de contacto:</strong> {GMAIL_DESTINO}</li>
            <li><strong className="text-tinta">Sitio web:</strong> https://antxniocaballero.vercel.app</li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">2 - Objeto y ámbito de aplicación</h2>
          <p>
            El presente sitio web tiene por objeto dar a conocer la trayectoria formativa, habilidades técnicas y proyectos de desarrollo de software realizados por {perfil.nombre}. El acceso y navegación por el sitio atribuye la condición de usuario e implica la aceptación plena de las disposiciones incluidas en este Aviso Legal
          </p>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">3 - Propiedad intelectual e industrial</h2>
          <p>
            El diseño gráfico, código fuente de la interfaz, textos, logotipos y estructura de este portfolio son propiedad de {perfil.nombre} o cuentan con autorización/licencia para su uso. Los repositorios enlazados en GitHub se rigen por las licencias específicas indicadas en cada proyecto. Queda prohibida la reproducción, distribución o modificación no autorizada de los contenidos propios de esta web con fines comerciales
          </p>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">4 - Responsabilidad y enlaces externos</h2>
          <p>
            El titular no se responsabiliza del mal uso que se realice de los contenidos de esta página ni de los daños derivados de interferencias o averías técnicas ajenas a su control. Este sitio web incluye enlaces a plataformas de terceros (como GitHub, LinkedIn o Google), sobre cuyas políticas o contenidos el titular no ejerce control editorial
          </p>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">5 - Legislación aplicable y jurisdicción</h2>
          <p>
            La relación entre el titular y el usuario se regirá por la normativa española vigente. Para la resolución de cualquier controversia que pudiera surgir en relación con el acceso o uso de este sitio web, las partes se someterán a los Juzgados y Tribunales de Murcia (España), salvo que la normativa aplicable en materia de consumidores y usuarios disponga otro fuero imperativo
          </p>
        </div>
      </div>
    </section>
  )
}

export function PoliticaPrivacidad() {
  return (
    <section className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 md:px-10 md:py-24">
      <div className="cabecera-seccion">
        <p className="etiqueta">Protección de datos · RGPD y LOPDGDD</p>
        <h1 className="titulo-seccion">Política de Privacidad</h1>
        <p className="mt-3 font-mono text-xs text-tinta-suave">Última actualización: {FECHA_ACTUALIZACION}</p>
      </div>

      <div className="tarjeta space-y-6 p-5 text-sm leading-relaxed text-tinta-suave sm:p-7 md:space-y-8 md:p-10 md:text-base">
        <div className="space-y-3">
          <h2 className="text-base font-bold text-tinta sm:text-lg">1 - Responsable del tratamiento</h2>
          <p>
            De conformidad con el Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), se informa que el responsable del tratamiento de los datos personales recabados a través de este sitio web es:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 break-words">
            <li><strong className="text-tinta">Responsable:</strong> {perfil.nombre}</li>
            <li><strong className="text-tinta">Domicilio:</strong> {perfil.ubicacion}</li>
            <li><strong className="text-tinta">Correo electrónico de contacto:</strong> {GMAIL_DESTINO}</li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">2 - Datos que tratamos y finalidad</h2>
          <p>
            Este sitio web está diseñado bajo el principio de minimización de datos y <strong className="text-tinta">no dispone de bases de datos propias para almacenar perfiles de visitantes</strong>:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-tinta">Formulario de contacto:</strong> Los datos introducidos (nombre, apellidos, correo electrónico y mensaje) no se almacenan en ningún servidor propio; el formulario genera un borrador directamente en tu cliente de correo electrónico (Gmail) para que envíes la consulta voluntariamente. Si nos escribes, tus datos se tratarán únicamente para atender y responder tu solicitud de contacto o propuesta profesional
            </li>
            <li>
              <strong className="text-tinta">Alojamiento técnico (Vercel Inc.):</strong> El proveedor de alojamiento web puede registrar de forma automatizada datos técnicos de conexión (como la dirección IP, navegador o fecha/hora de acceso) estrictamente necesarios para garantizar la seguridad, disponibilidad y entrega del sitio web
            </li>
            <li>
              <strong className="text-tinta">Contenido incrustado de terceros (Google Maps):</strong> Únicamente si aceptas las cookies de terceros, se cargará el mapa interactivo de Google Maps en la sección «Sobre mí», lo que implica la comunicación de tu dirección IP a Google LLC
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">3 - Base jurídica del tratamiento</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong className="text-tinta">Consentimiento del interesado (art. 6.1.a RGPD):</strong> Para el envío voluntario de consultas mediante correo electrónico y para la carga de servicios de terceros (Google Maps)</li>
            <li><strong className="text-tinta">Interés legítimo (art. 6.1.f RGPD):</strong> Para garantizar la seguridad técnica y el correcto funcionamiento del alojamiento web frente a ataques o errores</li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">4 - Plazo de conservación</h2>
          <p>
            Los correos electrónicos recibidos se conservarán únicamente durante el tiempo necesario para gestionar y responder la consulta planteada y, posteriormente, durante los plazos legales necesarios para atender posibles responsabilidades derivadas de la comunicación
          </p>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">5 - Destinatarios y transferencias internacionales</h2>
          <p>
            No se ceden datos personales a terceros salvo obligación legal o prestación de servicios técnicos esenciales:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong className="text-tinta">Vercel Inc. (EE. UU.):</strong> Proveedor de infraestructura y alojamiento web, adherido al Marco de Privacidad de Datos UE-EE. UU. (EU-U.S. Data Privacy Framework)</li>
            <li><strong className="text-tinta">Google LLC (EE. UU.):</strong> Proveedor del servicio Google Maps (solo si el usuario lo autoriza expresamente), adherido al Marco de Privacidad de Datos UE-EE. UU.</li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">6 - Derechos de las personas interesadas</h2>
          <p>
            Puedes ejercer en cualquier momento tus derechos de <strong className="text-tinta">acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad</strong>, así como retirar el consentimiento otorgado, enviando una solicitud a <strong className="text-tinta">{GMAIL_DESTINO}</strong> indicando en el asunto «Protección de Datos». Asimismo, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="underline decoration-acento underline-offset-4 hover:text-tinta">www.aepd.es</a>) si consideras que tus derechos no han sido debidamente atendidos
          </p>
        </div>
      </div>
    </section>
  )
}

export function PoliticaCookies({ alAbrirConfiguracion }) {
  return (
    <section className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 md:px-10 md:py-24">
      <div className="cabecera-seccion">
        <p className="etiqueta">Información sobre cookies · Art. 22.2 LSSI-CE</p>
        <h1 className="titulo-seccion">Política de Cookies</h1>
        <p className="mt-3 font-mono text-xs text-tinta-suave">Última actualización: {FECHA_ACTUALIZACION}</p>
      </div>

      <div className="tarjeta space-y-6 p-5 text-sm leading-relaxed text-tinta-suave sm:p-7 md:space-y-8 md:p-10 md:text-base">
        <div className="space-y-3">
          <h2 className="text-base font-bold text-tinta sm:text-lg">1 - ¿Qué son las cookies y tecnologías similares?</h2>
          <p>
            Las cookies y otras tecnologías de almacenamiento local (como <code className="font-mono text-xs text-tinta">localStorage</code>) son pequeños archivos o registros que se almacenan en tu navegador cuando visitas una página web para recordar tus preferencias o habilitar determinadas funcionalidades
          </p>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">2 - Tipos de cookies utilizadas en este sitio web</h2>
          <div className="overflow-x-auto rounded-md border border-borde">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs md:text-sm">
              <thead className="border-b border-borde bg-arena font-mono text-tinta">
                <tr>
                  <th className="p-3">Nombre / Clave</th>
                  <th className="p-3">Titular</th>
                  <th className="p-3">Finalidad</th>
                  <th className="p-3">Duración</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borde bg-papel/50">
                <tr>
                  <td className="p-3 font-mono text-tinta">acm_cookie_consent_v1</td>
                  <td className="p-3">Propia (localStorage)</td>
                  <td className="p-3">Técnica / Necesaria: guarda la elección del usuario sobre la aceptación o rechazo de cookies</td>
                  <td className="p-3">Persistente (hasta borrado del navegador)</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-tinta">NID, SOCS, CONSENT (Google Maps)</td>
                  <td className="p-3">Terceros (Google LLC)</td>
                  <td className="p-3">Funcionalidad de terceros: solo se instalan si el usuario acepta expresamente las cookies de terceros para visualizar el mapa interactivo de ubicación en «Sobre mí»</td>
                  <td className="p-3">Variable (según política de Google)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">3 - Gestión y revocación del consentimiento</h2>
          <p>
            Puedes modificar, aceptar o revocar tu consentimiento en cualquier momento haciendo clic en el siguiente botón o desde el enlace «Configurar cookies» disponible de forma permanente en el pie de página:
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={alAbrirConfiguracion}
              className="boton boton-primario w-full sm:w-auto"
            >
              Configurar o revocar cookies
            </button>
          </div>
        </div>

        <div className="space-y-3 border-t border-borde pt-6">
          <h2 className="text-base font-bold text-tinta sm:text-lg">4 - Cómo desactivar cookies desde tu navegador</h2>
          <p>
            También puedes permitir, bloquear o eliminar las cookies instaladas en tu equipo mediante la configuración de las opciones de tu navegador:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="underline decoration-acento underline-offset-4 hover:text-tinta">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="underline decoration-acento underline-offset-4 hover:text-tinta">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="underline decoration-acento underline-offset-4 hover:text-tinta">Apple Safari</a></li>
            <li><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="underline decoration-acento underline-offset-4 hover:text-tinta">Microsoft Edge</a></li>
          </ul>
        </div>
      </div>
    </section>
  )
}