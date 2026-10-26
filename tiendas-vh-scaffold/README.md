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
