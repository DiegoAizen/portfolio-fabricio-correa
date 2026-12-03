import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="container not-found-content">
        <p className="eyebrow">404 / RUTA NO ENCONTRADA</p>
        <h1>Esta página<br /><span>no existe.</span></h1>
        <p>Puede que el enlace haya cambiado o que la página ya no esté disponible.</p>
        <Link className="button button-primary" href="/">Volver al inicio ↗</Link>
      </section>
    </main>
  );
}
