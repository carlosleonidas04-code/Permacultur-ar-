import Link from 'next/link';

export default function Bienvenida() {
  return (
    <div className="flex flex-col items-center gap-8 px-2 py-10 text-center">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold text-primario">Permacultur-ar</h1>
        <p className="text-xl text-carbon">
          Diseñá regeneración: desde tu hogar hasta tu territorio.
        </p>
      </header>

      <ul className="space-y-2 text-sm text-carbon/80">
        <li>Descubrí qué podés mejorar en tu lugar.</li>
        <li>Recibí una ruta práctica y adaptada a tu zona.</li>
        <li>Registrá tus avances y mirá tu impacto real.</li>
      </ul>

      <nav className="flex w-full max-w-xs flex-col gap-3">
        <Link
          href="/empezar"
          className="rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90"
        >
          Comenzar
        </Link>
        <Link
          href="/rutas"
          className="rounded-boton border border-primario px-6 py-4 text-base font-semibold text-primario hover:bg-primario/5"
        >
          Explorar sin cuenta
        </Link>
      </nav>

      <p className="max-w-sm text-xs text-carbon/60">
        En menos de 10 minutos: contanos tu lugar, hacé el diagnóstico y completá tu
        primera acción. Sin costo, sin culpa y con tus datos privados por defecto.
      </p>
    </div>
  );
}
