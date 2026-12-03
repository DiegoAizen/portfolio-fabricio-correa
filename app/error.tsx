"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="not-found-page">
      <section className="container not-found-content">
        <p className="eyebrow">ERROR / ALGO NO HA SALIDO BIEN</p>
        <h1>Un momento<br /><span>y volvemos.</span></h1>
        <p>Ha ocurrido un problema inesperado al cargar esta página.</p>
        <button className="button button-primary" onClick={() => reset()}>Volver a intentar ↻</button>
      </section>
    </main>
  );
}
