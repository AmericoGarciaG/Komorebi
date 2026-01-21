# LOGIC: Reglas de Negocio Invariantes

- **[RULE-CATEGORIES-100]:** La suma de los porcentajes de las categorías (Drama, Acción, etc.) debe ser validada para sumar exactamente 100%. 
- **[RULE-RATING-ALGO]:** El Rating Global se calcula como: (Promedio de sitios externos * 0.4) + (Calificación manual del usuario * 0.6).
- **[RULE-IA-SUMMARY]:** Si el campo 'sinopsis_ia' está vacío, el sistema debe marcar el registro con el flag `status: "pending_deep_search"`.
- **[RULE-ARTISTIC-SCALE]:** Los elementos artísticos (Paleta, Personajes, Historia) se miden en una escala entera de 1 a 100.
