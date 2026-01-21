// app.js (Controlador Principal)

import { loadDB, saveDB } from './src/data/storage.js';
import { createCard } from './src/ui/render.js';
import { validateCategories, validateImportedRecord } from './src/core/validators.js';
import { seedData } from './src/data/seed.js';
import { applyFilters } from './src/core/filters.js';

document.addEventListener('DOMContentLoaded', () => {
    // --- Main Display, Buttons, and Filters ---
    const animeGrid = document.getElementById('anime-grid');
    const emptyState = document.getElementById('empty-state');
    const newAnimeBtn = document.getElementById('new-anime-btn');
    const searchBar = document.getElementById('search-bar');
    const toggleFiltersBtn = document.getElementById('toggle-filters-btn');
    const advancedFiltersPanel = document.getElementById('advanced-filters-panel');
    const tagFilters = document.getElementById('tag-filters');
    const artisticFilters = document.getElementById('artistic-filters');
    const filterPaleta = document.getElementById('filter-paleta');
    const filterPersonajes = document.getElementById('filter-personajes');
    const filterHistoria = document.getElementById('filter-historia');
    const filterPaletaValue = document.getElementById('filter-paleta-value');
    const filterPersonajesValue = document.getElementById('filter-personajes-value');
    const filterHistoriaValue = document.getElementById('filter-historia-value');

    // --- Modal Elements ---
    const modal = document.getElementById('edit-modal');
    const modalTitle = document.getElementById('modal-title');
    const form = document.getElementById('edit-form');
    const cancelBtn = document.getElementById('cancel-btn');
    const validationAlert = document.getElementById('validation-alert');
    const hiddenId = document.getElementById('edit-id');
    const occidentalTitle = document.getElementById('edit-occidental');
    const foneticoTitle = document.getElementById('edit-original_fonetico');
    const tipo = document.getElementById('edit-tipo');
    const estado = document.getElementById('edit-estado');
    const temporadas = document.getElementById('edit-temporadas');
    const capitulos = document.getElementById('edit-capitulos_totales');
    const categoriesContainer = document.getElementById('categories-container');
    const categorySumEl = document.getElementById('category-sum');
    const paletaSlider = document.getElementById('edit-paleta');
    const personajesSlider = document.getElementById('edit-personajes');
    const historiaSlider = document.getElementById('edit-historia');
    const paletaValue = document.getElementById('paleta-value');
    const personajesValue = document.getElementById('personajes-value');
    const historiaValue = document.getElementById('historia-value');
    const iaSimBtn = document.getElementById('ia-simulation-btn');
    const sinopsisIA = document.getElementById('edit-sinopsis');
    const elementosComunes = document.getElementById('edit-elementos-comunes');
    const diferenciadores = document.getElementById('edit-diferenciadores');

    // --- Data and State ---
    let allAnimeData = loadDB();
    if (allAnimeData.length === 0) {
        saveDB(seedData);
        allAnimeData = seedData;
    }

    const filterCriteria = { searchTerm: '', origins: [], types: [], artisticScores: { paleta: 0, personajes: 0, historia: 0 } };

    // --- Core Functions ---
    function renderCards(animeList) {
        animeGrid.innerHTML = animeList.map(createCard).join('');
        emptyState.classList.toggle('hidden', animeList.length > 0);
    }

    function updateDisplay() {
        filterCriteria.searchTerm = searchBar.value;
        filterCriteria.origins = Array.from(tagFilters.querySelectorAll('.filter-origin:checked')).map(el => el.value);
        filterCriteria.types = Array.from(tagFilters.querySelectorAll('.filter-type:checked')).map(el => el.value);
        filterCriteria.artisticScores = { paleta: parseInt(filterPaleta.value), personajes: parseInt(filterPersonajes.value), historia: parseInt(filterHistoria.value) };

        const filteredList = applyFilters(allAnimeData, filterCriteria);
        renderCards(filteredList);
    }

    // --- Modal Functions ---
    function openModal(animeId = null) {
        form.reset();
        categoriesContainer.innerHTML = '';
        validationAlert.classList.add('hidden');
        if (animeId) {
            const anime = allAnimeData.find(a => a.id === animeId);
            if (!anime) return;
            modalTitle.textContent = 'Editar Anime';
            hiddenId.value = anime.id;
            occidentalTitle.value = anime.identificacion.occidental;
            foneticoTitle.value = anime.identificacion.original_fonetico;
            tipo.value = anime.identificacion.tipo;
            estado.value = anime.produccion.estado;
            temporadas.value = anime.produccion.temporadas;
            capitulos.value = anime.produccion.capitulos_totales;
            (anime.analisis_ia.categorias || []).forEach(cat => addCategoryInput(cat.label, cat.pct));
            paletaSlider.value = anime.curaduria_usuario.artisticos.paleta;
            personajesSlider.value = anime.curaduria_usuario.artisticos.personajes;
            historiaSlider.value = anime.curaduria_usuario.artisticos.historia;
            sinopsisIA.value = anime.analisis_ia.sinopsis;
            elementosComunes.value = (anime.analisis_ia.elementos_comunes || []).join(', ');
            diferenciadores.value = anime.curaduria_usuario.diferenciadores;
        } else {
            modalTitle.textContent = 'Nuevo Anime';
            hiddenId.value = '';
            addCategoryInput();
        }
        updateSliderValues();
        updateCategorySum();
        modal.classList.remove('hidden');
    }

    function closeModal() { modal.classList.add('hidden'); }

    function handleSave(e) {
        e.preventDefault();
        const categorias = Array.from(document.querySelectorAll('#categories-container > div')).map(div => ({
            label: div.querySelector('.category-label').value,
            pct: parseFloat(div.querySelector('.category-pct').value) || 0
        })).filter(c => c.label);

        if (!validateCategories(categorias)) {
            validationAlert.textContent = 'Error: Las categorías deben sumar 100%.';
            validationAlert.classList.remove('hidden');
            return;
        }

        const id = hiddenId.value || self.crypto.randomUUID();
        const existing = allAnimeData.find(a => a.id === id);

        const animeData = {
            id,
            identificacion: {
                occidental: occidentalTitle.value,
                original_fonetico: foneticoTitle.value,
                tipo: tipo.value,
                origen: existing?.identificacion.origen || 'Anime'
            },
            produccion: {
                estado: estado.value,
                temporadas: parseInt(temporadas.value) || 0,
                capitulos_totales: parseInt(capitulos.value) || 0
            },
            media: { portada_url: existing?.media.portada_url || '' },
            analisis_ia: {
                categorias: categorias,
                sinopsis: sinopsisIA.value,
                elementos_comunes: elementosComunes.value.split(',').map(s => s.trim()).filter(Boolean)
            },
            curaduria_usuario: {
                artisticos: {
                    paleta: parseInt(paletaSlider.value),
                    personajes: parseInt(personajesSlider.value),
                    historia: parseInt(historiaSlider.value)
                },
                diferenciadores: diferenciadores.value
            },
            ratings: existing?.ratings || { externos: {}, usuario: 0 },
            streaming: existing?.streaming || { oficiales: [], alternativos: [] }
        };

        const existingIndex = allAnimeData.findIndex(a => a.id === id);
        if (existingIndex > -1) allAnimeData[existingIndex] = animeData;
        else allAnimeData.push(animeData);

        saveDB(allAnimeData);
        updateDisplay();
        closeModal();
    }

    // --- Helper & UI Functions ---
    function addCategoryInput(label = '', pct = 0) {
        const div = document.createElement('div');
        div.className = 'flex items-center space-x-2 mb-2';
        div.innerHTML = `
            <select class="category-label p-2 border rounded flex-grow bg-white/80">
                <option value="">Seleccionar Categoría</option>
                <option value="Acción">Acción</option>
                <option value="Aventura">Aventura</option>
                <option value="Comedia">Comedia</option>
                <option value="Drama">Drama</option>
                <option value="Fantasía">Fantasía</option>
                <option value="Misterio">Misterio</option>
                <option value="Romance">Romance</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Slice of Life">Slice of Life</option>
                <option value="Sobrenatural">Sobrenatural</option>
                <option value="Suspenso">Suspenso</option>
            </select>
            <input type="number" class="category-pct p-2 border rounded w-20 bg-white/80" placeholder="%" min="0" max="100" value="${pct}">
            <button type="button" class="remove-category text-rose-500 hover:text-rose-700 font-bold px-2">&times;</button>
        `;

        div.querySelector('.category-label').value = label;

        div.querySelector('.remove-category').addEventListener('click', () => {
            div.remove();
            updateCategorySum();
        });

        div.querySelector('.category-pct').addEventListener('input', updateCategorySum);

        categoriesContainer.appendChild(div);
        updateCategorySum();
    }

    function updateCategorySum() {
        const inputs = document.querySelectorAll('.category-pct');
        let sum = 0;
        inputs.forEach(input => sum += parseFloat(input.value) || 0);

        categorySumEl.textContent = `Suma de Porcentajes: ${sum}%`;

        const saveBtn = document.getElementById('save-btn');
        if (sum === 100) {
            categorySumEl.classList.remove('text-rose-600');
            categorySumEl.classList.add('text-emerald-600');
            saveBtn.disabled = false;
            saveBtn.classList.remove('opacity-50', 'pointer-events-none');
        } else {
            categorySumEl.classList.remove('text-emerald-600');
            categorySumEl.classList.add('text-rose-600');
            saveBtn.disabled = true;
            saveBtn.classList.add('opacity-50', 'pointer-events-none');
        }
    }

    function updateSliderValues() {
        paletaValue.textContent = paletaSlider.value;
        personajesValue.textContent = personajesSlider.value;
        historiaValue.textContent = historiaSlider.value;
    }

    function updateFilterSliderValues() { filterPaletaValue.textContent = filterPaleta.value; filterPersonajesValue.textContent = filterPersonajes.value; filterHistoriaValue.textContent = filterHistoria.value; }
    function simulateIaSearch() { sinopsisIA.value = "Análisis simulado: Una historia épica de crecimiento y desafío..."; elementosComunes.value = "Viaje del Héroe, Power System, Amistad"; }


    // --- Event Listeners ---
    searchBar.addEventListener('input', updateDisplay);
    tagFilters.addEventListener('change', updateDisplay);
    artisticFilters.addEventListener('input', () => { updateFilterSliderValues(); updateDisplay(); });
    toggleFiltersBtn.addEventListener('click', () => { const isHidden = advancedFiltersPanel.classList.toggle('hidden'); toggleFiltersBtn.innerHTML = `Filtros Avanzados ${isHidden ? '&#9662;' : '&#9652;'}`; });
    document.getElementById('add-category-btn').addEventListener('click', () => addCategoryInput());
    newAnimeBtn.addEventListener('click', () => openModal());
    animeGrid.addEventListener('click', e => {
        const action = e.target.dataset.action, id = e.target.dataset.id;
        if (action === 'edit') {
            openModal(id);
        } else if (action === 'delete') {
            if (confirm('¿Estás seguro de que quieres eliminar este anime? Esta acción no se puede deshacer.')) {
                allAnimeData = allAnimeData.filter(a => a.id !== id);
                saveDB(allAnimeData);
                updateDisplay();
            }
        }
    });
    form.addEventListener('submit', handleSave);
    cancelBtn.addEventListener('click', closeModal);
    iaSimBtn.addEventListener('click', simulateIaSearch);
    paletaSlider.addEventListener('input', updateSliderValues);
    personajesSlider.addEventListener('input', updateSliderValues);
    historiaSlider.addEventListener('input', updateSliderValues);

    // --- Sovereign Management Panel ---
    const exportBtn = document.getElementById('export-btn');
    const importBtn = document.getElementById('import-btn');
    const importFile = document.getElementById('import-file');
    const resetBtn = document.getElementById('reset-btn');

    function handleExport() {
        const dataStr = localStorage.getItem('komorebi_db');
        const data = JSON.parse(dataStr || '[]');
        const formattedJson = JSON.stringify(data, null, 2);
        const blob = new Blob([formattedJson], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'komorebi_library.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function handleImport() {
        importFile.click();
    }

    function handleFileImport(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);
                if (!Array.isArray(importedData)) {
                    alert('Error: El archivo JSON importado debe ser un array de registros.');
                    return;
                }

                let validRecords = [];
                let invalidCount = 0;
                for (const record of importedData) {
                    if (validateImportedRecord(record)) {
                        validRecords.push(record);
                    } else {
                        invalidCount++;
                    }
                }

                // For this implementation, we will merge valid records, replacing existing ones by ID.
                validRecords.forEach(record => {
                    const existingIndex = allAnimeData.findIndex(a => a.id === record.id);
                    if (existingIndex > -1) {
                        allAnimeData[existingIndex] = record;
                    } else {
                        allAnimeData.push(record);
                    }
                });

                saveDB(allAnimeData);
                updateDisplay();

                let message = `Importación completada. ${validRecords.length} registros procesados con éxito.`;
                if (invalidCount > 0) {
                    message += ` ${invalidCount} registros inválidos fueron omitidos.`;
                }
                alert(message);

            } catch (error) {
                alert('Error al procesar el archivo JSON. Asegúrate de que el formato es correcto.');

            } finally {
                // Reset file input to allow re-importing the same file
                importFile.value = '';
            }
        };
        reader.readAsText(file);
    }

    function handleReset() {
        if (confirm('¿Estás seguro de que quieres borrar toda tu biblioteca y recargar los datos de ejemplo? Esta acción no se puede deshacer.')) {
            localStorage.removeItem('komorebi_db');
            allAnimeData = [...seedData]; // Create a new copy
            saveDB(allAnimeData);
            updateDisplay();
            alert('El sistema ha sido reiniciado.');
        }
    }

    exportBtn.addEventListener('click', handleExport);
    importBtn.addEventListener('click', handleImport);
    importFile.addEventListener('change', handleFileImport);
    resetBtn.addEventListener('click', handleReset);


    // --- Initial Load ---
    updateFilterSliderValues();
    updateDisplay();
});

