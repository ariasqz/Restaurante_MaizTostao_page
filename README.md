# Maíz Tostáo Restaurante 🌽

Sitio web oficial de **Maíz Tostáo**, restaurante de cocina de autor santandereana y peruana en Pinchote, Santander (a 1 km de San Gil).

**Sitio en producción:** [maiztostao.com.co](https://maiztostao.com.co)

<p align="center">
  <img src="docs/captura-escritorio.jpg" alt="Página de inicio de Maíz Tostáo en escritorio, con Anita Tostáo saludando" width="78%">
  &nbsp;
  <img src="docs/captura-movil.jpg" alt="Página de inicio de Maíz Tostáo en el celular" width="18%">
</p>

## Qué incluye

- **Anita Tostáo**, la mascota, animada por capas solo con CSS: saluda en el inicio, sirve como mesera en el menú, celebra con confeti, vuela sobre el mapa y acompaña cada paso de la reserva.
- **Reserva en línea por pasos** (decoración, fecha y hora, datos y confirmación) que termina en WhatsApp.
- **Carta en PDF** descargable (`public/Docs/Carta.pdf`) y menú de eventos.
- Secciones de **Nosotros** (video), **Platos destacados**, **Celebraciones**, **Noticias y eventos**, **Reseñas de Google**, **Visítanos** (mapa) y **últimas publicaciones de Instagram**.
- Botón flotante de **WhatsApp** y barra de acciones rápidas en el celular.
- SEO: metadatos Open Graph, datos estructurados `Restaurant` (schema.org) y `sitemap.xml`.
- Accesible y liviano: respeta *reducir movimiento*, pausa las animaciones fuera de pantalla y la mayoría de secciones se entregan como HTML sin JavaScript.

## Tecnologías

| | |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router) + React 19 |
| Lenguaje | TypeScript |
| Estilos | CSS propio (`app/maiz.css`) + Tailwind CSS 3 |
| Fuentes | Arvo y Figtree, incluidas en `app/fonts` (licencia OFL) |
| Imágenes | `next/image` (locales en `public/img`, remotas en Cloudinary) |

## Correr el proyecto en tu computador

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Para probar la versión de producción:

```bash
npm run build
npm start
```

## Estructura

```
app/
  layout.tsx        # <head>, fuentes, metadatos SEO y datos estructurados
  page.tsx          # orden de las secciones
  maiz.css          # diseño del sitio y animaciones de Anita
  fonts/            # fuentes autoalojadas
sections/           # cada sección de la página (Hero, About, FeaturedDishes, ...)
components/
  anita/            # la mascota: AnitaRig, AnitaSaludo, AnitaMesera, AnitaFiesta
  ReservationModal  # reserva por pasos
  WhatsAppWidget    # botón flotante de WhatsApp
lib/
  site.ts           # teléfono, dirección, enlaces y PDFs en un solo lugar
  instagram.ts      # últimas publicaciones de Instagram
public/
  Docs/             # Carta.pdf y menú de eventos
  img/  mascota/    # fotos de platos y capas de Anita
```

## Tareas frecuentes

- **Cambiar la carta:** reemplaza `public/Docs/Carta.pdf` (mismo nombre) y sube el cambio.
- **Cambiar teléfono, dirección u horario:** edita `lib/site.ts`.
- **Cambiar platos destacados:** edita la lista `DISHES` en `sections/FeaturedDishes.tsx`.
- **Publicar una noticia:** agrégala de primera en `NEWS`, en `sections/News.tsx`.
- **Actualizar reseñas:** edita `RATING` y `REVIEWS` en `sections/Reviews.tsx`.
- **Precios de decoración:** edita `SERVICES` en `components/ReservationModal.tsx`.

## Instagram (opcional)

La sección de Instagram funciona sin configurar nada: muestra publicaciones fijas. Para que muestre las **últimas publicaciones reales** automáticamente:

1. Crea un token de larga duración de la API de Instagram (la cuenta debe ser profesional).
2. Agrega la variable de entorno `INSTAGRAM_ACCESS_TOKEN` en tu hosting (o en `.env.local` para pruebas). Mira `.env.example`.
3. El sitio consulta Instagram como máximo una vez por hora. Si el token vence (cada 60 días) o Instagram falla, vuelve solo a las publicaciones fijas: la página nunca se rompe.

> Nunca subas el token al repositorio: `.env*` está en `.gitignore`.

## Despliegue

Cada cambio que llega a la rama `main` se publica en [maiztostao.com.co](https://maiztostao.com.co). Antes de subir, verifica que compile:

```bash
npm run build
```

El build no necesita internet para las fuentes (están en el repositorio), y la carpeta `.next` no se versiona: el hosting la genera en cada despliegue.

---

Hecho con amor en Pinchote, Santander.
