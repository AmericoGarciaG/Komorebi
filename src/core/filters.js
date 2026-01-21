// src/core/filters.js

/**
 * Applies a chain of filters to the dataset.
 * @param {Array} data - The full list of anime.
 * @param {object} criteria - The filter criteria object.
 * @returns {Array} The filtered list of anime.
 */
export function applyFilters(data, criteria) {
    let filteredData = data;

    // 1. Text Search Filter
    if (criteria.searchTerm) {
        const term = criteria.searchTerm.toLowerCase().trim();
        if (term) {
            filteredData = filteredData.filter(anime => {
                const occidental = anime.identificacion.occidental?.toLowerCase() || '';
                const fonetico = anime.identificacion.original_fonetico?.toLowerCase() || '';
                return occidental.includes(term) || fonetico.includes(term);
            });
        }
    }

    // 2. Origin Tag Filter
    if (criteria.origins && criteria.origins.length > 0) {
        filteredData = filteredData.filter(anime => 
            criteria.origins.includes(anime.identificacion.origen)
        );
    }

    // 3. Type Tag Filter
    if (criteria.types && criteria.types.length > 0) {
        filteredData = filteredData.filter(anime => 
            criteria.types.includes(anime.identificacion.tipo)
        );
    }

    // 4. Artistic Score Filters
    if (criteria.artisticScores) {
        filteredData = filteredData.filter(anime => {
            const scores = anime.curaduria_usuario.artisticos;
            const meetsPaleta = scores.paleta >= criteria.artisticScores.paleta;
            const meetsPersonajes = scores.personajes >= criteria.artisticScores.personajes;
            const meetsHistoria = scores.historia >= criteria.artisticScores.historia;
            return meetsPaleta && meetsPersonajes && meetsHistoria;
        });
    }

    return filteredData;
}
