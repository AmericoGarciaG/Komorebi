# TESTS: El Guardián de la Calidad

### 1. FILOSOFÍA DE PRUEBAS
- **Prioridad de Invarianza:** Las pruebas no son opcionales. Ninguna lógica de `LOGIC.md` se considera implementada si no tiene un test asociado.
- **Defensa en Profundidad:** Se asume que el input (sea del usuario o de una IA externa) es potencialmente malicioso o erróneo.

### 2. ESTÁNDAR TÉCNICO (KOMOREBI MVP)
Para este proyecto (Frontend Vanilla JS), implementaremos un **Micro-Framework de Testing Interno**:
- Crear un archivo `/src/tests/runner.js` que permita ejecutar aserciones simples.
- **Pruebas Unitarias:** Deben validar las funciones de cálculo de rating y validación de porcentajes de categorías.
- **Pruebas de Integración:** Deben validar que al guardar un anime en `storage.js`, este pueda ser recuperado íntegramente.

### 3. PROTOCOLO DE INTEGRACIÓN CONTINUA (MOCK)
- Antes de cada entrega de código, el Agente debe simular la ejecución de los tests.
- Formato de reporte obligatorio:
  > [UNIT TESTS]: 4/4 PASSED
  > [INTEGRATION TESTS]: 2/2 PASSED
  > [RELEVANT ASSERTIONS]: "La suma de categorías es 100% -> OK"

### 4. VARIANTES SEGÚN DIMENSIÓN
- **Proyectos Pequeños:** Pruebas de caja negra sobre funciones críticas.
- **Proyectos Enterprise:** Pruebas E2E (Playwright/Cypress) y auditorías de seguridad.
