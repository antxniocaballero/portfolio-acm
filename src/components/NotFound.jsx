export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="etiqueta text-zinc-500 dark:text-zinc-400">Error 404</p>
      <h1 className="mt-4 text-[7rem] font-extrabold leading-none tracking-tight text-[#0A0A0A] dark:text-zinc-100 md:text-[10rem]">
        404
      </h1>
      <p className="mt-6 max-w-md text-lg text-zinc-600 dark:text-zinc-400">
        Esta ruta no existe o se ha movido.
      </p>
      <a
        href="/#inicio"
        className="mt-10 inline-flex rounded-xl bg-[#0A0A0A] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-zinc-200"
      >
        Volver al inicio
      </a>
    </section>
  )
}