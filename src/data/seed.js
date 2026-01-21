// /src/data/seed.js

/**
 * Seed data for the Komorebi application.
 * Follows the schema from ARCH.md and rules from LOGIC.md.
 */
export const seedData = [
    {
        id: "a1b2c3d4-e5f6-7890-1234-567890abcdef",
        identificacion: {
            occidental: "Attack on Titan",
            original_fonetico: "Shingeki no Kyojin",
            original_nativo: "進撃の巨人",
            tipo: "Serie",
            origen: "Anime" // Custom field for origin
        },
        produccion: {
            temporadas: 4,
            capitulos_totales: 89,
            duracion_promedio: "24 min",
            estado: "Finalizado"
        },
        media: {
            portada_url: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
            imagenes_famosas: []
        },
        analisis_ia: {
            sinopsis: "", // To be filled by IA simulation
            categorias: [
                { label: "Acción", pct: 40 },
                { label: "Misterio", pct: 30 },
                { label: "Drama", pct: 30 }
            ],
            elementos_comunes: [] // To be filled by IA simulation
        },
        curaduria_usuario: {
            artisticos: { paleta: 85, personajes: 95, historia: 98 },
            diferenciadores: "La cruda representación de la guerra y la supervivencia humana."
        },
        ratings: {
            externos: { mal: 9.09, anilist: 88, otros: 0 },
            usuario: 95
        },
        streaming: {
            oficiales: ["https://www.crunchyroll.com/series/GR751KNZY/attack-on-titan"],
            alternativos: []
        }
    },
    {
        id: "b2c3d4e5-f6a7-8901-2345-67890abcdef1",
        identificacion: {
            occidental: "Link Click",
            original_fonetico: "Shiguang Dailiren",
            original_nativo: "时光代理人",
            tipo: "Serie",
            origen: "Donghua"
        },
        produccion: {
            temporadas: 2,
            capitulos_totales: 24,
            duracion_promedio: "22 min",
            estado: "Finalizado"
        },
        media: {
            portada_url: "https://cdn.myanimelist.net/images/anime/1135/114867l.jpg",
            imagenes_famosas: []
        },
        analisis_ia: {
            sinopsis: "",
            categorias: [
                { label: "Suspenso", pct: 50 },
                { label: "Sobrenatural", pct: 50 }
            ],
            elementos_comunes: []
        },
        curaduria_usuario: {
            artisticos: { paleta: 92, personajes: 88, historia: 94 },
            diferenciadores: "El uso innovador de la fotografía como mecanismo de viaje en el tiempo."
        },
        ratings: {
            externos: { mal: 8.76, anilist: 86, otros: 0 },
            usuario: 90
        },
        streaming: {
            oficiales: ["https://www.crunchyroll.com/series/GEXH2J909/link-click"],
            alternativos: ["FansubZone", "AnimeFLV"]
        }
    },
    {
        id: "c3d4e5f6-a7b8-9012-3456-7890abcdef12",
        identificacion: {
            occidental: "Your Name",
            original_fonetico: "Kimi no Na wa.",
            original_nativo: "君の名は。",
            tipo: "Pelicula",
            origen: "Anime"
        },
        produccion: {
            temporadas: 0,
            capitulos_totales: 1,
            duracion_promedio: "107 min",
            estado: "Finalizado"
        },
        media: {
            portada_url: "https://cdn.myanimelist.net/images/anime/5/87048.jpg",
            imagenes_famosas: []
        },
        analisis_ia: {
            sinopsis: "",
            categorias: [
                { label: "Romance", pct: 70 },
                { label: "Drama", pct: 30 }
            ],
            elementos_comunes: []
        },
        curaduria_usuario: {
            artisticos: { paleta: 100, personajes: 85, historia: 90 },
            diferenciadores: "Visuales espectaculares y una banda sonora emotiva que se entrelazan perfectamente con la narrativa."
        },
        ratings: {
            externos: { mal: 8.85, anilist: 87, otros: 0 },
            usuario: 95
        },
        streaming: {
            oficiales: ["https://www.primevideo.com/detail/0RTN72O6P26L5B8JC5B1E5151F/"],
            alternativos: []
        }
    }
];
