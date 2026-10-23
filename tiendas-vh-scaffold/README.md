# Tiendas VH

Sitio de Tiendas VH desarrollado con Next.js. Incluye inicio, catálogo de nueve
productos, detalles, ubicación, políticas y formulario de contacto.

## Desarrollo local

Desde esta carpeta:

```bash
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:3000`. Los datos del catálogo y
los términos se leen de `../contenidos/mapa.json`; las imágenes se comparten
desde `../contenidos/`.

## Supabase

Configura `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` en
`.env.local` dentro de esta carpeta. No uses una clave `service_role`.
El formulario inserta contactos desde una ruta de servidor y necesita que la
migración `supabase/migrations/20261023110000_create_contactos.sql` se ejecute
en el SQL Editor del proyecto Supabase. La política resultante permite insertar
al rol anónimo y no permite consultar, actualizar ni borrar registros.

## Validación

```bash
npm run lint
npm run build
```

## Alcance pendiente

- Verificar el esquema y el flujo de inserción en el proyecto Supabase.
- Los enlaces de Facebook y WhatsApp son genéricos de demostración.
- Para generar URL canónicas, una directiva de sitemap en `robots.txt` y rutas
  en `sitemap.xml`, define `NEXT_PUBLIC_SITE_URL` con el dominio aprobado. No
  se configura un dominio provisional.
- Vercel y Google Analytics no están integrados en esta fase.
