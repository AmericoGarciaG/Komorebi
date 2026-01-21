# Komorebi - Wiki de Anime Soberana

> **Kybern Framework v5.1 Certified** 🌸

Plataforma de curaduría profunda para Anime, Donghua y Aeni, gobernada por el Kybern Framework. Komorebi permite a los usuarios crear perfiles artísticos detallados, validar categorías con precisión matemática, y mantener soberanía completa sobre sus datos.

## ✨ Características Principales

### 🎯 Validación de Categorías [RULE-CATEGORIES-100]
Motor de validación que garantiza que la suma de porcentajes de categorías (Drama, Acción, Romance, etc.) sea exactamente 100%, asegurando precisión en la clasificación.

### 🎨 Perfiles Artísticos
Sistema de evaluación artística con sliders interactivos para medir:
- **Paleta de Colores** (1-100): Calidad y coherencia visual
- **Diseño de Personajes** (1-100): Originalidad y expresividad
- **Narrativa** (1-100): Profundidad y estructura de la historia

### 🤖 Simulación de IA Deep Search
Integración preparada para análisis de IA que genera:
- Sinopsis inteligentes
- Distribución automática de categorías
- Identificación de elementos narrativos comunes

### 💾 Portabilidad Soberana
Sistema completo de exportación/importación en formato JSON que garantiza:
- Control total de tus datos
- Migración sin dependencias de plataforma
- Backup y restauración instantánea

### 📊 Rating Híbrido [RULE-RATING-ALGO]
Algoritmo de calificación que combina:
- Ratings externos (MyAnimeList, AniList) - 40%
- Calificación personal del usuario - 60%

## 🛠️ Stack Tecnológico

- **Frontend**: HTML5, Tailwind CSS
- **Lógica**: JavaScript Vanilla (ES6)
- **Persistencia**: LocalStorage (Simulación NoSQL)
- **Arquitectura**: Kybern Framework - Protocolo Nexus

## 🚀 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Live Server (extensión de VS Code) o cualquier servidor HTTP local

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/AmericoGarciaG/Komorebi.git
   cd Komorebi
   ```

2. **Ejecutar con Live Server**
   - Abrir el proyecto en VS Code
   - Clic derecho en `index.html`
   - Seleccionar "Open with Live Server"
   
   **Alternativa sin VS Code:**
   ```bash
   # Usando Python 3
   python -m http.server 8000
   
   # Usando Node.js (http-server)
   npx http-server
   ```

3. **Acceder a la aplicación**
   - Abrir navegador en `http://localhost:5500` (Live Server)
   - O en el puerto indicado por tu servidor HTTP

### Uso Básico

1. **Agregar un Anime**: Clic en el botón "+" para abrir el modal de creación
2. **Completar Información**: 
   - Identificación (nombre occidental, original, tipo)
   - Producción (temporadas, capítulos, estado)
   - Análisis (categorías que sumen 100%)
   - Evaluación artística (sliders 1-100)
3. **Guardar**: Los datos se persisten automáticamente en LocalStorage
4. **Exportar/Importar**: Usa los botones de la barra superior para gestionar tus datos

## 📁 Estructura del Proyecto

```
Komorebi/
├── docs/                    # Biblioteca de Gobierno Kybern
│   ├── AGENTS.md           # Directivas para agentes IA
│   ├── GOVERNANCE.md       # Reglas del framework
│   ├── ARCH.md             # Arquitectura y esquema NoSQL
│   ├── LOGIC.md            # Reglas de negocio invariantes
│   ├── DESIGN.md           # Guías de UX y estética
│   ├── TESTS.md            # Protocolos de testing
│   └── ROADMAP.md          # Planes futuros
├── src/                     # Código fuente
│   ├── core/               # Motor central (validación, storage)
│   ├── data/               # Gestión de datos
│   └── ui/                 # Componentes de interfaz
├── index.html              # Aplicación principal
├── app.js                  # Punto de entrada
├── AGENTS.md               # Gateway para agentes
└── README.md               # Este archivo
```

## 🎯 Reglas de Negocio Clave

- **[RULE-CATEGORIES-100]**: Las categorías deben sumar exactamente 100%
- **[RULE-RATING-ALGO]**: Rating = (Externos × 0.4) + (Usuario × 0.6)
- **[RULE-IA-SUMMARY]**: Registros sin sinopsis IA se marcan como `pending_deep_search`
- **[RULE-ARTISTIC-SCALE]**: Elementos artísticos en escala 1-100 (enteros)

## 🏗️ Esquema de Datos (NoSQL)

```json
{
  "id": "UUID",
  "identificacion": {
    "occidental": "",
    "original_fonetico": "",
    "original_nativo": "",
    "tipo": "Serie|Pelicula|Especial"
  },
  "produccion": {
    "temporadas": 0,
    "capitulos_totales": 0,
    "duracion_promedio": "",
    "estado": "Emision|Finalizado"
  },
  "media": {
    "portada_url": "",
    "imagenes_famosas": []
  },
  "analisis_ia": {
    "sinopsis": "",
    "categorias": [{"label": "", "pct": 0}],
    "elementos_comunes": []
  },
  "curaduria_usuario": {
    "artisticos": {
      "paleta": 0,
      "personajes": 0,
      "historia": 0
    },
    "diferenciadores": ""
  },
  "ratings": {
    "externos": {"mal": 0, "anilist": 0, "otros": 0},
    "usuario": 0
  },
  "streaming": {
    "oficiales": [],
    "alternativos": []
  }
}
```

## 🧪 Testing

Los tests están excluidos del repositorio de producción pero disponibles en desarrollo:
- Tests de validación de categorías
- Tests de cálculo de rating
- Tests de persistencia
- Tests de importación/exportación

Ver `docs/TESTS.md` para protocolos completos.

## 🗺️ Roadmap

Consulta `docs/ROADMAP.md` para ver las funcionalidades planificadas en futuras versiones.

## 📜 Licencia

Este proyecto está gobernado por el Kybern Framework v5.1 y es de código abierto.

## 🤝 Contribuciones

Este proyecto sigue el Protocolo Nexus. Antes de contribuir:
1. Lee `AGENTS.md` para entender el flujo de trabajo
2. Consulta `docs/GOVERNANCE.md` para reglas del framework
3. Revisa `docs/ARCH.md` para la arquitectura
4. Sigue `docs/LOGIC.md` para reglas de negocio

---

**Desarrollado con el Kybern Framework** | MVP v1.4 | 2026
