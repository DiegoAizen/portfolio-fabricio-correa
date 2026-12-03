# Plan de recursos visuales — Fase final

## Estado
No se han generado ni integrado imágenes definitivas. Los visuales actuales de la portada y las tarjetas de proyecto son composiciones CSS temporales. La producción visual queda bloqueada hasta cerrar contenido, rutas, diseño y responsive.

## Principios
- Generar recursos originales con IA solo al final.
- No simular capturas reales de productos ni presentar mockups conceptuales como pantallas funcionales.
- No incluir texto incrustado, marcas de terceros, logos de servicios ni datos reales.
- Mantener estética oscura editorial, carbón, superficies neutras y acento lima suave.
- Evitar estética genérica de IA, exceso de glow, circuitos decorativos y gradientes multicolor.
- El usuario no ha proporcionado una fotografía de perfil aprobada: no generar un rostro que pretenda representar a Diego. Mantener el monograma DC.

## Inventario previsto

| Asset | Uso | Proporción | Brief |
|---|---|---:|---|
| `hero-main.webp` | Hero de portada | 16:9 | Composición abstracta editorial que sugiera arquitectura de software, sistemas conectados y producto digital; fondo oscuro, iluminación controlada, sin texto ni personas. |
| `project-ruti.webp` | Tarjeta y ficha Ruti | 16:9 | Concepto visual de movilidad interurbana y rutas conectadas; no reproducir mapas reales, matrículas ni interfaces falsas. |
| `project-bizzoo-comercio.webp` | Tarjeta y ficha Bizzoo Comercio | 16:9 | Ecosistema de comercio local, catálogo, compra y reparto; mockup conceptual claramente ilustrativo. |
| `project-bizzoo-asistente.webp` | Tarjeta y ficha Bizzoo Asistente | 16:9 | Atención conversacional y panel operativo para negocios; no mostrar mensajes reales ni afirmar integración activa. |
| `project-gym-mpv.webp` | Tarjeta y ficha Gym MPV | 16:9 | Plataforma de fitness, planificación y gestión de entrenamiento; visual conceptual, no capturas ficticias. |
| `project-domotica-ia.webp` | Tarjeta y ficha Domótica + IA | 16:9 | Hogar conectado con sensores y automatización local, estética arquitectónica sobria. |
| `project-trading-floor.webp` | Tarjeta y ficha Aizens Trading Floor | 16:9 | Centro analítico experimental con dashboards abstractos, sin cifras de rentabilidad ni señales reales. |
| `project-aizens-agency.webp` | Tarjeta y ficha Aizens Agency | 16:9 | Inteligencia comercial y descubrimiento de oportunidades locales, mapas abstractos y datos ficticios. |
| `project-postalsorter.webp` | Tarjeta y ficha PostalSorter | 16:9 | Clasificación postal y planificación de rutas con datos completamente ficticios. |
| `project-aizen-brain.webp` | Tarjeta y ficha Aizen Brain | 16:9 | Conocimiento conectado y documentación para agentes, sin exponer pantallas, endpoints ni IDs internos. |

## Integración
1. Cerrar la composición responsive y los espacios de cada recurso.
2. Generar primero hero y cuatro proyectos destacados; generar el resto solo si las fichas realmente los necesitan.
3. Revisar cada imagen por coherencia, artefactos, privacidad y fidelidad al estado del proyecto.
4. Exportar AVIF/WebP con tamaños responsive y calidad optimizada.
5. Integrar mediante `next/image`, alt text descriptivo y dimensiones explícitas.
6. Verificar LCP, CLS y lectura en móvil.
7. Actualizar este inventario con los nombres y tamaños finales.

## Gate
No iniciar la generación hasta que Diego apruebe que el sitio ya tiene contenido, layout y responsive cerrados.