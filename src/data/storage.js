// src/data/storage.js

/**
 * Loads the database from LocalStorage.
 * @returns {Array} The database array or an empty array if it doesn't exist.
 */
export function loadDB() {
    const dbJson = localStorage.getItem('komorebi_db');
    return dbJson ? JSON.parse(dbJson) : [];
}

/**
 * Saves the database to LocalStorage.
 * @param {Array} data - The database array to save.
 */
export function saveDB(data) {
    localStorage.setItem('komorebi_db', JSON.stringify(data));
}
