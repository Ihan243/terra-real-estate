# TERRA — Real Estate

Demostración inmobiliaria bilingüe de AB Studio para Costa Rica. Incluye seis propiedades en venta, un alquiler mensual, siete ubicaciones y tres asesores ficticios. Los anuncios, precios, planos y visitas son ilustrativos.

## Ejecución local

Se probó con Node.js 26.13.0 y npm 11.20.0 en Windows. Desde la raíz del proyecto:

```sh
npm ci
npm run dev
```

Abra [la aplicación local](http://localhost:3000). Para servir el artefacto de producción y reproducir la auditoría:

```sh
npm run lint
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1 --port 3481
```

En una segunda terminal:

```sh
npx playwright install chromium
npm run qa
```

La prueba usa el puerto 3481. La variable opcional `QA_URL` permite cambiar el origen. Los resultados y capturas se guardan en `qa/`.

## Arquitectura

| Directorio o archivo | Responsabilidad |
| --- | --- |
| `app/[[...path]]/page.tsx` | App Router, validación de rutas y slugs, HTML renderizado en servidor, títulos y Open Graph por idioma |
| `app/layout.tsx`, `app/style.css` | Tipografías locales, identidad de Stitch, rejillas y comportamiento responsive |
| `proxy.ts` | Aplica el idioma de un enlace compartido a la petición y a la cookie de preferencia |
| `src/Site.tsx`, `src/ui.tsx` | Navegación, favoritos, tarjetas, encabezados y acciones comunes |
| `src/Editorial.tsx` | Inicio, ubicaciones, servicios, nosotros, equipo y privacidad |
| `src/data.ts`, `src/listings.json`, `src/details.json` | Inventario tipado, fichas bilingües, regiones, agentes y servicios |
| `src/Catalogue.tsx`, `src/Map.tsx` | Filtros, ordenamiento, selección y mapa esquemático |
| `src/Detail.tsx`, `src/Forms.tsx` | Galería, distribución, plano, contacto y validaciones locales |
| `src/Door.tsx`, `src/scene.ts` | Secuencia Beyond the Door y escena WebGL |
| `public/media/`, `src/Photo.tsx` | Fotografías WebP locales, tamaños responsivos y vistas iniciales de la puerta |
| `stitch_terra_luxury_real_estate_website/` | Exportación original de Stitch conservada para comparación |

Se utiliza Next.js App Router, React, TypeScript, Three.js, Lucide React y fuentes Fontsource. Las transiciones usan CSS, IntersectionObserver y requestAnimationFrame. El motor Three.js se descarga por demanda. Playwright, Lighthouse, ESLint y Sharp son herramientas de desarrollo. Las versiones exactas están en `package.json` y `package-lock.json`.

## Beyond the Door

La primera vista reproduce un fotograma local de la propia escena. Al aproximar el puntero, tocar o activar la entrada por teclado, se prepara la escena tridimensional. La cámara mira una hoja de teca procedural con listones, herrajes de bronce, profundidad de marco, muros con relieve visual, vegetación y sombras direccionales. El raycaster detecta la hoja. La tecla Enter en el botón inicia el mismo recorrido.

La apertura espera 150 ms, gira durante 1.100 ms y solapa un avance de cámara de 1.400 ms. El cierre visual dura 700 ms. El fondo coincide con la fotografía del hero. El renderer, las texturas, las geometrías y el contexto WebGL se liberan al salir. Con WebGL indisponible se usa perspectiva CSS. Con movimiento reducido se omite la cámara. «Omitir intro» permite salir inmediatamente.

La clave de sesión es `terra_intro_seen`. Para repetir el recorrido, elimine esa clave en las herramientas de desarrollo y recargue el inicio. Con JavaScript desactivado se muestra el HTML de la portada.

## Datos y catálogo

Cada propiedad lleva identificador, slug, nombre, ubicación, modalidad, tipo, precio USD, habitaciones, baños, estacionamientos, áreas de construcción y terreno, amenidades, descripción ES/EN, galería, coordenadas generales de la zona, agente, fecha y estado. Los slugs válidos producen fichas y las rutas desconocidas devuelven 404.

`/properties` combina filtros por intersección. Los parámetros son `op`, `location`, `type`, `minPrice`, `maxPrice`, `beds`, `baths`, `area`, `lot`, `amenity` y `name`. Las amenidades se separan con `|`. Las superficies y habitaciones son mínimos inclusivos. La relevancia respeta el orden editorial. `sort=asc|desc|recent` cambia el orden. `view=grid|list|map` selecciona la presentación. El buscador de inicio convierte el intervalo de precio en límites de URL.

Ejemplo: `/properties?op=venta&location=Escaz%C3%BA&maxPrice=1000000`.

Los favoritos se almacenan bajo `terra_saved_ids` en localStorage. El contador y las tarjetas comparten el estado. El evento de almacenamiento sincroniza otras pestañas del mismo origen. El idioma inicial es español. La cookie `terra_lang` recuerda la selección y `?lang=en` permite compartir una vista en inglés.

## Mapas y formularios

El mapa esquemático local dibuja las zonas del Valle Central y el Pacífico. Incluye marcadores, lista sincronizada, vista previa, zoom, desplazamiento por arrastre y flechas de teclado. Los marcadores próximos tienen una separación visual para poder seleccionarlos. Las coordenadas corresponden a zonas y no identifican domicilios.

Los formularios de captación, consulta y visita validan datos en memoria y muestran una confirmación simulada. La propiedad seleccionada determina el asesor. La fecha mínima de visita corresponde al día local del visitante. No existen endpoints de recepción. WhatsApp muestra una simulación interna. Las pruebas automatizadas usan datos ficticios.

## Recursos y decisiones de diseño

La carpeta original contiene 14 pantallas HTML y tres documentos Markdown. Las URL de fotografía compartidas entre pantallas devolvieron una página de acceso de Google. La entrega usa diez fotografías ilustrativas de Pexels y conserva las referencias originales en Stitch. `scripts/demo-photos.mjs` registra los identificadores de Pexels y genera los WebP. Las imágenes locales ya están incluidas. La aplicación opera sin solicitudes a Pexels, Google Fonts o proveedores cartográficos. [Licencia de Pexels](https://www.pexels.com/license/)

Los asesores ficticios usan iniciales sobre fotografías arquitectónicas. Para resolver la discrepancia entre la ficha y el catálogo de Stitch, The Urban Loft figura en venta por USD 285.000. Patio del Sol demuestra el alquiler mensual por USD 3.200. Papagayo demuestra una ubicación sin inventario.

## Despliegue posterior en Vercel

Desde la raíz que contiene `package.json`, elija el preset Next.js, instalación con `npm ci` y compilación con `npm run build`. Mantenga el directorio de salida predeterminado de Next.js. Si se conoce el dominio definitivo, defina `SITE_URL` con su origen HTTPS para fijar el sitemap. Las páginas ficticias llevan `noindex, nofollow` y `robots.txt` bloquea el rastreo. La aplicación admite despliegue SSR. [Next.js en Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Alcance de la verificación

La auditoría y las mediciones se detallan en [QA-REPORT.md](QA-REPORT.md). El rendimiento publicado depende de la red y del dispositivo. Los recorridos automatizados se ejecutaron en Chromium de escritorio con emulación de tamaños móviles. Una revisión de accesibilidad con tecnologías de asistencia y una prueba en Safari/iOS físico requieren validación adicional.
