// src/core/search.js

/**
 * Filters a list of anime based on a search term.
 * @param {Array} animeList - The full list of anime.
 * @param {string} searchTerm - The user's search input.
 * @returns {Array} The filtered list of anime.
 */
export function filterAnime(animeList, searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
        return animeList;
    }

    return animeList.filter(anime => {
        const occidental = anime.identificacion.occidental?.toLowerCase() || '';
        const fonetico = anime.identificacion.original_fonetico?.toLowerCase() || '';
        return occidental.includes(term) || fonetico.includes(term);
    });
}
