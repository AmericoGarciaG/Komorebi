// src/core/validators.js

/**
 * Validates the category percentages.
 * Adheres to [RULE-CATEGORIES-100].
 * @param {Array} categories - Array of category objects, e.g., [{ label: 'Drama', pct: 50 }]
 * @returns {boolean} True if the sum is 100, false otherwise.
 */
export function validateCategories(categories) {
    if (!Array.isArray(categories)) {
        return false;
    }
    const sum = categories.reduce((total, category) => total + (category.pct || 0), 0);
    // Use a small epsilon for floating point comparison
    return Math.abs(sum - 100) < 0.001;
}

export function validateImportedRecord(record) {
    if (!record || typeof record !== 'object') return false;

    // Basic structure validation based on ARCH.md
    const requiredKeys = [
        "id", "identificacion", "produccion", "media",
        "analisis_ia", "curaduria_usuario", "ratings", "streaming"
    ];
    if (!requiredKeys.every(key => key in record)) {
        
        return false;
    }

    // [RULE-CATEGORIES-100] validation
    const categories = record.analisis_ia.categorias || [];
    if (!Array.isArray(categories)) return false;

    const totalPct = categories.reduce((sum, cat) => sum + (cat.pct || 0), 0);

    // Allow for small floating point inaccuracies
    const isValid = Math.abs(100 - totalPct) < 0.001;
    if (!isValid) {
        
    }
    return isValid;
}
