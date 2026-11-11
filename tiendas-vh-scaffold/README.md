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
El formulario inserta contactos desde una ruta de servidor. En una instalación
nueva, ejecuta las migraciones
`supabase/migrations/20261023110000_create_contactos.sql` y
`supabase/migrations/20261111100000_add_colonia_and_email_consent.sql`, en ese
orden, en el SQL Editor del proyecto Supabase. Si la primera migración ya está
aplicada, ejecuta únicamente la segunda. La política permite insertar al rol
anónimo y no permite consultar, actualizar ni borrar registros. La nueva
migración agrega colonia y el consentimiento opcional para correos.

La nueva columna `colonia` se incorpora inicialmente sin `NOT NULL` para no
inventar información en registros existentes; una restricción `NOT VALID`
exige el valor en inserciones nuevas. Después de aplicar la migración, si deseas
vaciar la tabla y hacer obligatoria la colonia para todos los registros, puedes
ejecutar este bloque en el SQL Editor. **Elimina permanentemente todos los
contactos existentes y reinicia el contador de IDs; no lo ejecutes si necesitas
conservar esos registros.**

```sql
BEGIN;

TRUNCATE TABLE public.contactos RESTART IDENTITY;
ALTER TABLE public.contactos
  VALIDATE CONSTRAINT contactos_colonia_required_check;
ALTER TABLE public.contactos
  ALTER COLUMN colonia SET NOT NULL;

COMMIT;
```

La columna `acepta_correos` es `false` por defecto para no atribuir
retroactivamente consentimiento a contactos ya registrados.

## Protección contra spam

El formulario valida datos en el navegador y otra vez en el servidor, la base
impone restricciones, un honeypot descarta bots básicos y Cloudflare Turnstile
se verifica antes de insertar en Supabase. Si Turnstile no está configurado,
el formulario queda deshabilitado y la API falla de forma cerrada.

Configura estas variables en `.env.local` para desarrollo y en los entornos
aprobados de Vercel:

```dotenv
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
TURNSTILE_EXPECTED_HOSTNAME=localhost
```

Registra en Cloudflare Turnstile los hostnames usados (por ejemplo, `localhost`
para desarrollo y el dominio aprobado para producción). La clave de sitio es
pública; `TURNSTILE_SECRET_KEY` es privada y nunca debe llevar el prefijo
`NEXT_PUBLIC_`, publicarse, enviarse por chat ni agregarse a Git. En producción
`TURNSTILE_EXPECTED_HOSTNAME` es obligatorio y debe ser solo el hostname, sin
protocolo ni ruta. Reinicia el servidor local después de cambiar variables.

Antes de abrir el formulario públicamente, confirma las variables de Vercel y
que el aviso de privacidad informe del uso de Cloudflare Turnstile.

## Google Tag Manager y Google Analytics

El contenedor GTM se carga solo en producción mediante
`NEXT_PUBLIC_GTM_ID`. El ID anotado para este proyecto (`GTM-TSSFH5MC`) es un
ID de contenedor de Google Tag Manager, no un ID de medición GA4 (`G-...`).
Configúralo en el entorno Production de Vercel. El sitio publica estos eventos
en `dataLayer`, sin información personal:

- `product_select` (`item_id`, `item_name`)
- `social_click` (`network`)
- `contact_form_start`
- `contact_form_attempt`
- `contact_form_submit` (solo tras superar validaciones locales)
- `generate_lead` (solo después de que el servidor confirme el guardado)
- `map_embed_loaded` (carga del iframe; no mide clics dentro del mapa)

En Google Tag Manager, configura una etiqueta Google/GA4 con el ID de medición
de la propiedad y publica el contenedor. Después crea las activaciones/eventos
de GA4 para los eventos anteriores y verifica su recepción en DebugView/Realtime.
No envíes campos del formulario ni datos personales como parámetros.

Para canonical, Open Graph, sitemap y robots del dominio publicado, configura
también `NEXT_PUBLIC_SITE_URL=https://tiendas-vh.vercel.app` en Production.
Los cambios de variables de entorno requieren un nuevo despliegue.

## Validación

```bash
npm run lint
npm run build
```

## Alcance pendiente

- Verificar el esquema y el flujo de inserción en el proyecto Supabase.
- Configurar y probar CAPTCHA anti-bots antes de abrir el formulario en
  producción.
- Confirmar y corregir, si hace falta, que la URL y el iframe de Google Maps
  identifiquen la sucursal Tiendas VH. El centro del iframe fue confirmado y
  sus coordenadas aparecen en el SEO local, pero Google Maps aún muestra el
  nombre “Bodega Aurrera Express”; verificar el pin visualmente antes del
  despliegue.
- Los enlaces de Facebook y WhatsApp son genéricos de demostración.
- Para generar URL canónicas, una directiva de sitemap en `robots.txt` y rutas
  en `sitemap.xml`, define `NEXT_PUBLIC_SITE_URL` con el dominio aprobado. No
  se configura un dominio provisional.
- Vercel y Google Analytics no están integrados en esta fase.
