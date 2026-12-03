"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getStatusClass, projects } from "@/lib/portfolio";

export default function ProjectCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const categories = useMemo(() => ["Todos", ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    return projects.filter((project) => {
      const matchesCategory = category === "Todos" || project.category === category;
      const searchableText = [project.name, project.category, project.tagline, project.description, project.contribution, project.status, ...project.highlights, ...project.technologies].join(" ").toLocaleLowerCase("es");
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <div>
      <div className="catalog-controls">
        <div className="catalog-search">
          <span aria-hidden="true">⌕</span>
          <label className="sr-only" htmlFor="project-search">Buscar proyectos</label>
          <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por nombre, tecnología o área..." />
          {query ? <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda">×</button> : null}
        </div>
        <p className="catalog-count" aria-live="polite">{filteredProjects.length} de {projects.length} proyectos</p>
      </div>
      <div className="catalog-filters" aria-label="Filtrar proyectos por categoría">
        {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={category === item ? "catalog-filter is-active" : "catalog-filter"} aria-pressed={category === item}>{item}</button>)}
      </div>
      {filteredProjects.length ? (
        <div className="catalog-grid">
          {filteredProjects.map((project) => (
            <article className="catalog-card" key={project.slug}>
              <div className="project-card-topline" style={{ padding: 0, border: 0 }}>
                <span className="project-category">{project.category}</span>
                <span className={`project-status ${getStatusClass(project.status)}`}><i />{project.status}</span>
              </div>
              <h2>{project.name}</h2><p>{project.tagline}</p><p>{project.description}</p>
              <div className="tag-list">{project.technologies.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}</div>
              <Link className="text-link group" href={`/proyectos/${project.slug}`}>Ver caso de estudio <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty"><h2>No encontramos proyectos</h2><p>Prueba con otra búsqueda o cambia el filtro de categoría.</p><button type="button" className="text-link" onClick={() => { setQuery(""); setCategory("Todos"); }}>Limpiar filtros ↗</button></div>
      )}
    </div>
  );
}
