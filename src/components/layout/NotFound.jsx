export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center bg-papel px-5 py-20 text-center">
      <p className="etiqueta">Error 404</p>
      <h1 className="mt-4 font-mono text-[7rem] font-semibold leading-none tracking-tight text-tinta md:text-[10rem]">
        404
      </h1>
      <p className="mt-6 max-w-md text-lg text-tinta-suave">
        Esta ruta no existe o se ha movido.
      </p>
      <a href={`${import.meta.env.BASE_URL}#inicio`} className="boton boton-primario mt-10">
        Volver al inicio
      </a>
    </section>
  )
}
