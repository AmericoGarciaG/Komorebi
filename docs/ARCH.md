# ARCH: Stack y Esquema de Datos

- **Stack:** HTML5, Tailwind CSS, JavaScript Vanilla (ES6), Persistencia en LocalStorage (Simulación NoSQL).
- **Esquema NoSQL (KomorebiDoc):**
  ```json
  {
    "id": "UUID",
    "identificacion": { "occidental": "", "original_fonetico": "", "original_nativo": "", "tipo": "Serie|Pelicula|Especial" },
    "produccion": { "temporadas": 0, "capitulos_totales": 0, "duracion_promedio": "", "estado": "Emision|Finalizado" },
    "media": { "portada_url": "", "imagenes_famosas": [] },
    "analisis_ia": { "sinopsis": "", "categorias": [{ "label": "", "pct": 0 }], "elementos_comunes": [] },
    "curaduria_usuario": { "artisticos": { "paleta": 0, "personajes": 0, "historia": 0 }, "diferenciadores": "" },
    "ratings": { "externos": { "mal": 0, "anilist": 0, "otros": 0 }, "usuario": 0 },
    "streaming": { "oficiales": [], "alternativos": [] }
  }
  ```
