# Finca Paraíso — web comercial

Sitio de **Finca Paraíso**, proyecto ecológico de camping, glamping y pasadías en Jayaco, Bonao (República Dominicana). Next.js 15 (App Router) + TypeScript, sin dependencias de UI: todo el estilo sale del sistema de diseño de la marca.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio: hero, experiencias, incluido, actividades, comidas, cómo reservar |
| `/camping` | Planes Libre y Sencillo, precios por adulto/niño, incluye |
| `/glamping` | La Casita (2 pers.) y La Mansión (4 pers.) |
| `/pasadia` | Detalles, precio y horario |
| `/comidas` | Combo de las 3 comidas y adicionales |
| `/actividades` | Incluidas y con costo extra |
| `/estadia` | Información de estadía + checklist «Qué traer» |
| `/reservar` | **Cotizador** → envía la cotización por WhatsApp |
| `/preguntas` | FAQ (con datos estructurados FAQPage) |
| `/contacto` | WhatsApp, ubicación |

`/reservar?plan=camping-libre|camping-sencillo|glamping-casita|glamping-mansion|pasadia|comidas` abre el cotizador con el plan elegido.

## Cotizaciones por WhatsApp

Todas las cotizaciones y botones de contacto van al **809-940-4545** (`wa.me/18099404545`). Para cambiarlo, edita `SITE.whatsapp` en `lib/site.ts`.

## Dónde editar

- `lib/site.ts` — datos del negocio: WhatsApp, Instagram, dominio, **precios**, planes, FAQ, checklist.
- `lib/quote.ts` — reglas del cotizador (mínimos, capacidad, días de apertura, mensaje de WhatsApp).
- `app/globals.css` — tokens del sistema de diseño (solo modo claro) y componentes `fp-`.
- `app/**/opengraph-image.jpg` — imágenes para compartir (se regeneran si cambias precios o textos clave).
- `public/img/` — fotos y logos. Las fotos actuales son recortes de los flyers: reemplázalas por fotos reales en alta manteniendo los nombres.

## SEO incluido

- Metadatos por página: título, descripción, `canonical`, Open Graph y Twitter Card.
- Imagen de vista previa diseñada (1200×630) para cada ruta: `app/**/opengraph-image.jpg` y `twitter-image.jpg`, con su texto alternativo.
- Datos estructurados schema.org: `Campground` + `LocalBusiness` (precios, ofertas, horario, servicios, teléfono), `WebSite`, `BreadcrumbList` en cada página y `FAQPage` en `/preguntas`.
- `sitemap.xml` con imágenes, `robots.txt` (las vistas previas de Vercel no se indexan), `manifest.webmanifest`, favicon, íconos y `apple-icon`.
- Fuentes de la marca servidas desde el propio sitio (`next/font/local`) e imágenes optimizadas con `next/image` (AVIF/WebP).
- Encabezados de seguridad y caché en `next.config.ts`. Vercel Analytics y Speed Insights listos.

## Deploy en Vercel

1. En Vercel: **Add New → Project → Import** `lanzzerot/fincaparaiso-web`. Framework: Next.js (detectado). Sin cambios en build.
2. Variables de entorno (opcionales, ver `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — dominio definitivo, p. ej. `https://fincaparaiso.com.do`. Si no se define, se usa el dominio de producción de Vercel.
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — código de Google Search Console.
3. **Settings → Domains**: agrega el dominio y redirige `www` al dominio principal (o al revés).
4. En el proyecto de Vercel activa **Analytics** y **Speed Insights**.

## Aparecer en Google

1. [Google Search Console](https://search.google.com/search-console) → Agregar propiedad → «Prefijo de URL» con el dominio → método **Etiqueta HTML**. Copia el valor de `content` en `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy y pulsa Verificar.
2. En Search Console → **Sitemaps**, envía `sitemap.xml`.
3. En **Inspección de URLs**, solicita la indexación de `/`, `/camping`, `/glamping`, `/pasadia` y `/reservar`.
4. Crea o reclama el perfil en **Google Business Profile** (categoría «Camping» / «Zona de acampada») con el mismo nombre, teléfono y enlace a la web: es lo que hace aparecer la finca en Google Maps y en búsquedas locales.
5. Valida los datos estructurados en [Rich Results Test](https://search.google.com/test/rich-results) y la vista previa al compartir en [opengraph.xyz](https://www.opengraph.xyz).

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

