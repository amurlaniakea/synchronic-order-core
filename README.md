# synchronic-order-core 🌌

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24907767.svg)](https://doi.org/10.5281/zenodo.24907767)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL_3.0_or_later-blue.svg)](LICENSE)

**Demo en vivo:** [https://amurlaniakea.github.io/synchronic-order-core/](https://amurlaniakea.github.io/synchronic-order-core/)

![La Dinámica del Tiempo — 260 Postulados](assets/image_1cdac3f8.jpg)

*«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»*

## Qué es
Explorador educativo, sin dependencias, de los 260 postulados de *La Dinámica del Tiempo* (frecuencia 13:20, Kin 1–260). Cada postulado está clasificado por su Kin, su Sección (0–19), su Paso (1–13) y su Parte (I–III) del tratado. Los postulados son obra de José Argüelles (Valum Votan); este repositorio es una herramienta de estudio para explorarlos.

## Funciones
- Búsqueda por texto, concepto o número de Kin.
- Filtros por Parte, Sección, Paso y estado de estudio.
- Tres vistas: tarjetas, cuadro matriz 20×13 y cuadro tabular.
- Marcar postulados como estudiados o destacados, y añadir notas personales.
- Exportar el progreso a CSV.
- Modo claro y oscuro.

El progreso no se guarda entre visitas: usa «Exportar Progreso» antes de cerrar la página.

## Idioma
Contenido e interfaz están únicamente en español. Si lo necesitas en otro idioma, puedes traducir la página desde tu navegador.

## Uso en local
No hay nada que instalar:

```bash
git clone https://github.com/amurlaniakea/synchronic-order-core
cd synchronic-order-core
python3 -m http.server 8000   # y abre http://localhost:8000
node --test tests/*.test.js   # tests de integridad (Node 20 o superior)
```

## Estructura
- `index.html`: la aplicación completa (HTML, CSS y JS), con los postulados incrustados.
- `data/postulates.js`: copia de los datos que usan los tests de integridad.
- `tests/`: comprobaciones de integridad.
- `CITATION.cff`: metadatos de cita (los usa Zenodo).

## Cómo citar
Para citar todas las versiones usa el DOI [10.5281/zenodo.24907767](https://doi.org/10.5281/zenodo.24907767), que siempre apunta a la última. La versión v1.1.0 tiene el DOI [10.5281/zenodo.25383315](https://doi.org/10.5281/zenodo.25383315). Los metadatos están en [CITATION.cff](CITATION.cff).

## Licencia
[AGPL-3.0-or-later](LICENSE).

## 📧 Contacto
- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Blog**: [dev.to/magopredator](https://dev.to/magopredator)
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)

---
© 2026 Pedro Sordo Martínez · [**MagoPredator** SPAIN](https://dev.to/magopredator)
