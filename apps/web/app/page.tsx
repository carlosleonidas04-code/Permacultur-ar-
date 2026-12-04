export default function Bienvenida() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold text-primario">Permacultur-ar</h1>
        <p className="text-xl text-carbon">
          Diseñá regeneración: desde tu hogar hasta tu territorio.
        </p>
      </header>

      <ul className="space-y-2 text-sm text-carbon/80">
        <li>Descubrí qué podés mejorar en tu lugar.</li>
        <li>Recibí una ruta práctica y adaptada a tu zona.</li>
        <li>Conectate con personas, proyectos y recursos de tu comunidad.</li>
      </ul>

      <nav className="flex w-full max-w-xs flex-col gap-3">
        <a
          href="#"
          className="rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90"
        >
          Comenzar
        </a>
        <a
          href="#"
          className="rounded-boton border border-primario px-6 py-4 text-base font-semibold text-primario hover:bg-primario/5"
        >
          Explorar sin cuenta
        </a>
      </nav>

      <footer className="text-xs text-carbon/60">
        Piloto en San Juan · Próximamente diagnóstico regenerativo
      </footer>
    </main>
  );
}
