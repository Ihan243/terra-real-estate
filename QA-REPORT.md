# TERRA — Informe de QA

**26 de noviembre de 2026 · Costa Rica.** Compilación de producción servida en loopback. El alcance es la demostración comercial de AB Studio.

## Inventario y fidelidad visual

Se revisaron las diez pantallas principales de Stitch (entrada, inicio, catálogo, ficha, guardadas, ubicaciones, servicios, propietarios, equipo y contacto) y las cuatro composiciones móviles. Se usaron el sistema de diseño, las especificaciones de movimiento y el handoff como referencias. El inventario de origen incluye 17 archivos distintos por SHA-256. Los cinco archivos de componentes independientes mencionados en la documentación, los modelos GLB/GLTF y las fotografías binarias no estaban en la exportación.

Se encontraron 14 identificadores de imagen reutilizados en distintas pantallas. La recuperación directa de los 14 devolvió HTML de acceso a Google. Se conservaron los identificadores de diseño, se prepararon fotografías ilustrativas locales y se construyó la escena con geometría y texturas procedurales. Las imágenes de perfil se sustituyeron por iniciales y fotografía de arquitectura.

Se compararon las capturas de la portada con el HTML original renderizado en escritorio y móvil utilizando las mismas fotografías sustitutas. Tras la comparación se ajustaron la escala del título, la cabecera, la posición de búsqueda en escritorio y el orden hero–buscador en móvil.

| Vista | Referencia | Implementación |
| --- | --- | --- |
| Portada de escritorio | [Stitch](qa/stitch-homepage.jpg) | [TERRA](qa/home-desktop.jpg) |
| Portada móvil | [Stitch](qa/stitch-mobile_experience.jpg) | [TERRA](qa/home-mobile.jpg) |
| Puerta tridimensional | Especificación de movimiento de Stitch | [Escritorio](qa/entrance-desktop.jpg) · [Móvil](qa/entrance-mobile.jpg) |
| Exploración móvil | Exportaciones de catálogo y ficha | [Catálogo](qa/properties-mobile.jpg) · [Ficha](qa/casa-horizonte-mobile.jpg) |

## Verificación funcional

Se ejecutaron instalación de dependencias, ESLint, comprobación TypeScript y build de producción. La prueba de navegador se ejecutó contra `next start`. Las aserciones y los resultados se conservan en [el script de QA](scripts/qa.mjs) y [la salida de la ejecución](qa/browser-results.json).

| Área | Comprobaciones |
| --- | --- |
| Rutas | 28 URL del sitemap responden 200 con título principal en el HTML. Un slug desconocido devuelve 404. |
| Beyond the Door | Canvas WebGL activo, apertura por teclado, clic directo sobre la hoja, retirada del canvas, persistencia por sesión, omisión y movimiento reducido. Acceso con WebGL indisponible y portada visible con JavaScript desactivado. |
| Búsqueda | Transferencia del formulario de inicio al catálogo, precio mínimo y máximo, intervalo, ubicación, modalidad, tipo, habitaciones, baños, áreas, amenidades compuestas, nombre y estado vacío. |
| Resultados | Relevancia inicial, precio ascendente, descendente y fecha reciente. Contador, eliminación de filtros, lista y cuadrícula. |
| Mapa | Marcadores y propiedad activa, selección desde el listado, vista previa enlazada, aumento, desplazamiento con teclado y centrado. |
| Favoritos | Guardar desde el catálogo, consultar guardadas, recargar, eliminar y mostrar el estado vacío. |
| Ficha | Galería, contador, deslizamiento táctil, flechas, Escape, pantalla completa y transferencia de la propiedad y el asesor al formulario de visita. |
| Formularios | Campos obligatorios, rechazo de fechas pasadas, revisión de errores y confirmación simulada en consulta, visita y captación. Campos inactivos antes de disponer de JavaScript. |
| Idioma | Cambio al inglés, persistencia al navegar, título localizado, atributo de idioma y apertura directa mediante URL. |
| Responsive | 320, 390, 768, 1024, 1280, 1440 y 1920 px. Comprobación de ancho de documento en inicio, catálogo, mapa, ficha, favoritos, ubicaciones y tres formularios. Apertura del drawer móvil y navegación móvil. |
| Red y consola | El recorrido principal monitoriza errores JavaScript, errores de consola, POST y solicitudes fuera del origen local. |

## Lighthouse móvil

Medición de laboratorio con Lighthouse 13.6.0, Chrome local en modo headless y el perfil móvil predeterminado con red y CPU simuladas. Cada fila corresponde a una navegación nueva contra la compilación de producción anterior al ajuste final del gesto táctil de la galería. Los archivos enlazados conservan las mediciones y parámetros.

| Ruta | Rendimiento | Accesibilidad | Buenas prácticas | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Inicio](qa/lighthouse-home.json) | 94 | 100 | 100 | 3,03 s | 0 |
| [Catálogo](qa/lighthouse-catalogue.json) | 91 | 100 | 100 | 3,45 s | 0 |
| [Casa Horizonte](qa/lighthouse-detail.json) | 90 | 100 | 100 | 3,48 s | 0 |

Se alcanzaron los umbrales solicitados de puntuación y CLS en las tres rutas medidas. **El LCP móvil superó el objetivo de 2,5 segundos en las tres.** Estas pruebas cubren Chromium y una máquina de laboratorio. La conformidad integral con WCAG 2.2 AA y el rendimiento de usuarios reales requieren comprobación adicional.

## Problemas encontrados y correcciones

- Se reemplazaron importaciones de fuentes incompatibles con las rutas de los paquetes instalados. Las fuentes ahora se sirven localmente.
- El coste de crear el contexto 3D al cargar la página afectaba a la primera pintura. La entrada usa vistas previas de su propia geometría y prepara Three.js ante interacción. Se añadieron derivados WebP, prioridad de imagen y precarga de la tipografía editorial.
- Se corrigió la expresión de validación telefónica para el motor de patrones HTML y se distinguieron los mensajes del formulario del avisador interno del router en las pruebas.
- Se añadieron nombres accesibles a filtros, se ajustó la jerarquía del catálogo y se corrigió el destino de pantalla completa para usar un elemento admitido por la API.
- La separación visual de los marcadores del Valle Central facilita la selección de propiedades próximas.

- Se corrigió la transición de la galería para reconocer el gesto desde el primer fotograma. El recorrido final envía un gesto táctil nativo mediante Chromium y verifica el cambio de imagen.

## Preparación para despliegue

La compilación y los flujos de demostración se pueden desplegar con el preset Next.js de Vercel. Quedan abiertos el objetivo móvil de LCP, la revisión manual con lector de pantalla, las pruebas en dispositivos físicos y la posibilidad de sustituir las fotografías ilustrativas por los archivos originales de Stitch cuando estén disponibles. Las áreas privadas, el CRM, los pagos, las reservas reales y las integraciones inmobiliarias quedan fuera del alcance acordado.
