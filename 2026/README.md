# Mercado eléctrico argentino · Resumen 2026

Página interactiva con el año del Mercado Eléctrico Mayorista (MEM) en datos: precios, petróleo y gas, generación, demanda, los tres mercados de la Res. SE 400/2025, la regulación de 2026 y lo previsto para 2027.

**MEB Ingeniería · Proyectos Eléctricos — Ing. Marcelo Molle.** Elaboración propia con datos públicos de CAMMESA y normativa de la Secretaría de Energía. No es una herramienta oficial.

## Contenido

| Archivo | Qué es |
|---|---|
| `index.html` | La página (autocontenida: datos, estilos y código adentro) |
| `lib/echarts.min.js` | Biblioteca de gráficos ECharts 5.5.1 (si falta, la página la busca en jsDelivr) |
| `og.png` | Imagen de vista previa del enlace (1200 × 627) |
| `Resumen_MEM_2026_librito.pdf` | El mismo resumen en formato librito A4 (22 páginas: una por sección y una por cada mes), para leer o imprimir |
| `datos/datos2026.json` | Series mensuales y agregados que usa la página |
| `datos/base_cammesa.json` | Base oficial de CAMMESA (Variables Relevantes, ene-2022 a oct-2026) extraída del Monitor MEM, para verificar |
| `fuente/` | Scripts y plantillas para regenerar todo (`datos.py`, `build.py`, `build_carrusel.py`, `carrusel.js`, `src/`) |
| `carrusel/` | Carrusel de LinkedIn (PDF de 8 láminas) y texto del posteo |

## Fuentes

- **Series mensuales**: CAMMESA, «Variables Relevantes del MEM». Enero de 2025 a octubre de 2026: base de datos oficial. Noviembre de 2026: resumen mensual (PDF).
- **Reglas**: Res. SE 400/2025 (B.O. 21-10-2025) y modificatorias de 2026 (Res. SE 78, 99 y 293).
- **Precios estacionales**: Res. SE 22, 109, 151, 190, 305 y 328 de 2026.
- **Contexto de petróleo y GNL**: notas periodísticas fechadas, enlazadas en cada hito de la página.

## Cómo actualizar (por ejemplo, en enero con diciembre)

1. Editar `fuente/datos.py`: agregar el mes a cada serie (y `"dic"` a `M26`). Las series salen de la base «Variables Relevantes del MEM» de CAMMESA.
2. Si hay hitos nuevos, sumarlos a la lista `HITOS` de `fuente/src/hitos.js` (fecha, tipo, título, texto y fuente).
3. `python3 fuente/extraer_datos.py <monitor_mem.sqlite> <precios_serie.csv> datos/base_cammesa.json` con la base nueva y `python3 fuente/verificar_contra_base.py`: compara lo cargado en `datos.py` con la base oficial.
4. `python3 fuente/build.py` → regenera `index.html` y `datos/datos2026.json`. El script corta si falla algún control (asignada + MAT + spot = oferta; suma por fuente = oferta; promedios de 12 meses de CAMMESA).
5. `python3 fuente/build_carrusel.py && node fuente/carrusel.js` → regenera el carrusel y `og.png` (necesita Node, Playwright y Chrome).
6. `python3 fuente/build_librito.py && node fuente/librito.js` → regenera `Resumen_MEM_2026_librito.pdf`. Los hitos salen de `fuente/src/hitos.js` y los bloques «Lo que viene» y «Fuentes» de `fuente/src/pagina.html`, así que el librito y la página no se desfasan.

## Salvedades

- El monómico spot (Variables Relevantes) no es el mismo indicador que los «precios mensuales energizados» del DTE.
- Antes de noviembre de 2025 no existía la separación en tres mercados: la comparación del spot con 2025 es orientativa.
- Los valores de noviembre de 2026 salen del resumen mensual y pueden ajustarse con la base definitiva.

## Derechos

© 2026 MEB Ingeniería · Ing. Marcelo Molle. Elaboración propia con datos públicos de CAMMESA. Se permite citar con mención de la fuente; prohibida la reproducción total o parcial sin autorización (Ley 11.723). Los datos de base son públicos y pertenecen a sus fuentes (CAMMESA, Boletín Oficial); el aviso alcanza a la elaboración: textos, análisis, gráficos, diseño y código.
