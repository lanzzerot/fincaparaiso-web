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
- `public/img/` — fotos y logos. Las fotos actuales son recortes de los flyers: reemplázalas por fotos reales en alta manteniendo los nombres.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Despliegue recomendado: Vercel (importar el repo, sin variables de entorno).
