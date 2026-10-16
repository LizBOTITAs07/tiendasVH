# Plan de Actividades - Tiendas VH

## Objetivo y orden de entrega

Implementar el catálogo informativo Tiendas VH en cuatro entregas secuenciales: **MVP → Supabase → Vercel → Google Analytics 4**. No avanzar a la fase siguiente hasta cumplir los criterios verificables de la anterior y crear su log. El alcance no incluye blog funcional ni campañas de correo.

La aplicación usa Next.js, una tabla Supabase llamada `contactos`, despliegue en Vercel y GA4 al final. Firebase queda descartado. No inventar contenido, recursos ni credenciales. Las variables privadas las entrega el responsable mediante configuración de entorno; no deben incluirse en código cliente, documentación o logs.

## Fase 1: Preparación

**Actividades mínimas**

- Confirmar stack, secuencia y alcance; resolver el uso de `contenidos/` como única carpeta de contenidos.
- Validar los nueve productos, dirección y enlace Google Maps en `contenidos/mapa.json`.
- Confirmar la imagen única compartida para productos, el recurso `vistaMapa.jpg` si está disponible y los recursos de marca requeridos.
- Registrar enlaces genéricos de demostración para Facebook/WhatsApp, texto de términos y dependencias futuras de Supabase/GA4.

**Cierre**

- Datos de catálogo y ubicación están validados; la ruta de contenidos es única.
- Recursos o dependencias ausentes están anotados como bloqueos, no sustituidos por datos inventados.
- Se crea un log de fase sin secretos ni datos personales.

## Fase 2: MVP funcional sin persistencia ni analítica

**Actividades mínimas**

- Implementar Next.js, navegación, footer 2026, identidad visual y adaptación móvil/escritorio.
- Construir bienvenida, catálogo de nueve productos, detalles `/productos/[id]`, ubicación/mapa, enlaces sociales, formulario con validación, página de políticas y términos, aviso de próxima disponibilidad para el enlace de blog y 404.
- Mantener el formulario en modo no persistente: validar y explicar su estado, sin simular un guardado ni afirmar que se enviaron datos.
- Aplicar SEO progresivo con metadatos de Next.js, contenido accesible, robots/sitemap y textos alternativos coherentes.
- Probar todos los recorridos y documentar defectos o bloqueos.

**Cierre**

- Los nueve productos y todos los datos visibles coinciden con contenidos; los detalles inválidos y rutas inexistentes tienen respuesta adecuada.
- Formulario bloquea valores inválidos o falta de aceptación y no afirma persistencia.
- Navegación, recursos y contenido funcionan en móvil/escritorio sin desbordamientos ni errores bloqueantes.
- SEO base, páginas legales, aviso de blog, sitemap y robots están comprobados; el log de fase está creado.
- Supabase, despliegue productivo y GA4 aún no se integran.

## Fase 3: Supabase

**Actividades mínimas**

- Crear/configurar únicamente la tabla `contactos`, con nombre, email, teléfono y fecha de registro.
- Configurar variables de entorno y políticas con permisos mínimos; nunca exponer `service_role` en cliente.
- Conectar el formulario: guardar un único registro por envío válido y comunicar éxito solo tras confirmación de Supabase.
- Probar validación, persistencia, duplicados accidentales, errores de servicio y seguridad sin registrar datos sensibles.

**Cierre**

- Envío válido persiste una sola vez con los campos requeridos; entradas inválidas o sin aceptación no se guardan.
- Errores de Supabase se comunican claramente y no exponen secretos.
- El esquema no contiene tablas adicionales y el log de fase documenta pruebas y bloqueos.

## Fase 4: Vercel

**Actividades mínimas**

- Configurar en Vercel las variables necesarias para Supabase en los entornos correspondientes.
- Desplegar y probar rutas, metadatos, formulario con persistencia, HTTPS, políticas, mapa y 404 en el dominio publicado.
- Confirmar que no se publicaron datos de prueba ni secretos.

**Cierre**

- El sitio público funciona y el formulario guarda en el proyecto Supabase de producción.
- Los logs de despliegue y recorridos de usuario no tienen fallos bloqueantes.
- URL, resultados, pendientes y log de fase quedan documentados sin credenciales.

## Fase 5: Google Analytics 4

**Actividades mínimas**

- Incorporar el ID de medición suministrado después de aprobar el despliegue.
- Medir clics en redes, mapa y productos, interacción y resultado del formulario, sin enviar nombre, email, teléfono ni otros datos personales.
- Distinguir intento de envío de éxito confirmado; evitar eventos duplicados.
- Verificar recepción en la propiedad correcta e informes de sesiones e interacción.

**Cierre**

- Eventos aparecen en GA4 de producción una vez por interacción; el éxito solo se registra cuando Supabase confirma el guardado.
- No se transmiten datos personales y el log de fase queda documentado.

## Fase 6: Verificación final

**Actividades mínimas**

- Ejecutar regresión integral en móvil y escritorio para catálogo, productos, mapa, redes, políticas, formulario, 404, persistencia y eventos.
- Auditar SEO, accesibilidad, rendimiento, robots/sitemap, variables de entorno y ausencia de información de prueba.
- Crear log de cierre con versión/URL, pruebas, resultados, incidencias y siguientes pasos.

**Cierre**

- Recorridos publicados completos sin defectos bloqueantes; cada pendiente está asignado o documentado.
- Logs de cada fase existen y no incluyen secretos ni datos personales.

## Dependencias y convenciones

- La carpeta vigente es `contenidos/`; si el equipo decide otra ruta, actualizar ambos documentos y el código para mantener una sola referencia.
- No se conocen enlaces oficiales, credenciales de Supabase ni ID de GA4: usar los enlaces genéricos previstos para demostración y registrar como bloqueantes los valores que deban ser entregados. No inventar ni solicitar secretos en los logs.
- El PRD pide una sola imagen compartida para productos por limitación de tiempo; no atribuirle detalles que no muestra.
- SEO se trabaja gradualmente desde el MVP y se vuelve a comprobar en producción. Las palabras clave son editoriales, no se renderizan como `meta keywords`.
- Crear un log por fase bajo `contenidos/` con fecha, tareas, áreas modificadas, comandos/pruebas, resultado, bloqueos y siguiente fase. Excluir secretos, contenido de `.env` y datos personales.