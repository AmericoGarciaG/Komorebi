// src/ui/render.js

/**
 * Calculates the global rating based on external and user ratings.
 * Adheres to [RULE-RATING-ALGO].
 * @param {object} ratings - The ratings object.
 * @returns {number} The calculated global rating.
 */
export function calculateGlobalRating(ratings) {
    // A simple average for multiple external sites
    const externalValues = Object.values(ratings.externos).filter(r => typeof r === 'number');
    const externalAvg = externalValues.length > 0 ? externalValues.reduce((a, b) => a + b, 0) / externalValues.length : 0;
    const userRating = ratings.usuario || 0;

    // [RULE-RATING-ALGO]: (Promedio de sitios externos * 0.4) + (Calificación manual del usuario * 0.6)
    const globalRating = (externalAvg * 0.4) + (userRating * 0.6);

    return Math.round(globalRating * 10) / 10; // Round to one decimal place
}


const COLOR_MAP = {
    "Acción": "#e63946",
    "Aventura": "#f97316",
    "Comedia": "#eab308",
    "Drama": "#457b9d",
    "Fantasía": "#9b5de5",
    "Misterio": "#6366f1",
    "Romance": "#ec4899",
    "Sci-Fi": "#06b6d4",
    "Slice of Life": "#22c55e",
    "Sobrenatural": "#d946ef",
    "Suspenso": "#4b5563",
    "Default": "#9ca3af"
};

function getCategoryColor(label) {
    return COLOR_MAP[label] || COLOR_MAP["Default"];
}


export function createCard(anime) {
    const placeholderGradient = `linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)`;
    const imageErrorHandler = `this.onerror=null; this.parentElement.style.background='${placeholderGradient}'; this.style.display='none'; this.parentElement.querySelector('.fallback-title').style.display='flex';`;

    const globalRating = calculateGlobalRating(anime.ratings);
    const coverUrl = anime.media.portada_url;

    // Stacked Category Bar with labels
    const categories = anime.analisis_ia.categorias || [];
    const stackedCategoryBar = categories
        .map(cat => `<div style="background-color: ${getCategoryColor(cat.label)}; width: ${cat.pct}%" title="${cat.label}: ${cat.pct}%"></div>`)
        .join('');
    const categoryLabels = categories
        .map(cat => `<span class="text-xs px-1.5 py-0.5 rounded-full" style="color: white; background-color: ${getCategoryColor(cat.label)}">${cat.label}</span>`)
        .join('');

    // Artistic bars with labels
    const artistic = anime.curaduria_usuario.artisticos || { paleta: 0, personajes: 0, historia: 0 };
    const artisticBars = `
        <div class="flex items-center gap-2">
            <span class="text-[10px] font-bold text-slate-700 w-24">Arte: ${artistic.paleta}</span>
            <div class="w-full bg-slate-100 rounded-full h-2"><div class="h-2 rounded-full progress-gradient" style="width: ${artistic.paleta}%"></div></div>
        </div>
        <div class="flex items-center gap-2">
            <span class="text-[10px] font-bold text-slate-700 w-24">Personajes: ${artistic.personajes}</span>
            <div class="w-full bg-slate-100 rounded-full h-2"><div class="h-2 rounded-full progress-gradient" style="width: ${artistic.personajes}%"></div></div>
        </div>
        <div class="flex items-center gap-2">
            <span class="text-[10px] font-bold text-slate-700 w-24">Historia: ${artistic.historia}</span>
            <div class="w-full bg-slate-100 rounded-full h-2"><div class="h-2 rounded-full progress-gradient" style="width: ${artistic.historia}%"></div></div>
        </div>
    `;

    const productionDetails = anime.identificacion.tipo === 'Pelicula'
        ? '1 Película'
        : `${anime.produccion.temporadas || 0} Temporadas | ${anime.produccion.capitulos_totales || 0} Caps`;

    return `
        <div class="bg-white/60 rounded-2xl shadow-lg overflow-hidden group transition-std hover:shadow-2xl hover:-translate-y-1" data-id="${anime.id}">
            <div class="relative h-72 w-full object-cover">
                <div class="fallback-title hidden absolute inset-0 justify-center items-center text-center p-4">
                    <span class="text-white font-semibold text-lg">${anime.identificacion.occidental}</span>
                </div>
                <img src="${coverUrl}" alt="Cover for ${anime.identificacion.occidental}" class="w-full h-full object-cover" onerror="${imageErrorHandler}">
                
                <div class="absolute top-3 right-3 w-16 h-16 rounded-full bg-gradient-to-tr from-slate-500 to-slate-800 p-0.5 shadow-lg">
                    <div class="bg-slate-50 w-full h-full rounded-full flex flex-col justify-center items-center">
                        <span class="text-xs text-slate-800 -mb-1">Rating</span>
                        <span class="font-bold text-2xl text-slate-800">${globalRating.toFixed(1)}</span>
                    </div>
                </div>
            </div>
            <div class="p-5 flex-grow flex flex-col">
                <div class="flex justify-between items-end mb-1">
                    <span class="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Composición:</span>
                </div>
                <div class="flex w-full h-2.5 rounded-full overflow-hidden mb-2" title="Categorías">${stackedCategoryBar}</div>
                <div class="flex flex-wrap gap-1 mb-3 justify-center">${categoryLabels}</div>

                <h3 class="font-bold font-serif text-xl truncate text-slate-800" title="${anime.identificacion.occidental}">${anime.identificacion.occidental}</h3>
                <p class="text-sm text-slate-500 mb-3">${productionDetails}</p>
                
                <div class="space-y-2 mb-4">${artisticBars}</div>
                
                <div class="mt-auto pt-4 border-t-2 border-slate-100 flex justify-end">
                    <button data-action="edit" data-id="${anime.id}" class="text-sm bg-slate-600 hover:bg-slate-800 text-white py-2 px-4 rounded transition-std">Editar</button>
                    <button data-action="delete" data-id="${anime.id}" class="text-sm bg-rose-500 hover:bg-opacity-80 text-white py-2 px-4 rounded ml-2 transition-std">Eliminar</button>
                </div>
            </div>
        </div>
    `;
}




