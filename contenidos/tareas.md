# Tareas de Implementación - Tiendas VH

> Ejecutar las fases estrictamente en orden. Cada fase debe cumplir sus criterios de aceptación y dejar su log antes de iniciar la siguiente.

## Orden obligatorio de entrega

1. **MVP funcional sin persistencia ni analítica.** Construir y probar el catálogo informativo completo.
2. **Supabase.** Conectar el formulario y validar el guardado en la tabla `contactos`.
3. **Vercel.** Desplegar el MVP ya integrado con Supabase y validar producción.
4. **Google Analytics 4.** Integrar el ID y los eventos después de validar el sitio publicado.

No implementar blogs ni envío de campañas de correo en este alcance. El enlace de blog debe mostrar un aviso de próxima disponibilidad. No inventar configuraciones, datos, enlaces oficiales ni credenciales: registrar lo faltante como bloqueo. Nunca escribir secretos en documentación, código cliente o logs; el responsable los proporcionará mediante variables de entorno.

## Fase 1: Preparación y definición de insumos

- [x] **T01. Confirmar el stack y alcance.** Next.js, Supabase, Vercel y GA4; el orden de implementación será MVP → Supabase → Vercel → GA4. **Cierre:** alcance y dependencias documentados; Firebase queda descartado.
- [x] **T02. Validar el contenido existente.** Revisar nombres, precios, descripciones de los nueve productos, dirección y enlace de Maps en `mapa.json`. **Cierre:** los datos son correctos y completos; conservar el estado validado si no cambian.
- [x] **T03. Resolver la ruta de contenidos.** Acordar el uso de la carpeta existente `contenidos/` frente a `/contenido` del PRD. **Cierre:** existe una única ruta de referencia y el agente la usa en todo el proyecto.
- [x] **T04. Confirmar recursos visuales.** Usar una sola imagen compartida para productos y detalles, el recurso de mapa `vistaMapa.jpg` si existe, y preparar la mascota e ilustración de bienvenida alineadas con la marca. **Cierre:** cada recurso requerido está disponible o su ausencia queda registrada como bloqueo, sin inventar archivos.
- [x] **T05. Registrar dependencias externas sin bloquear el MVP.** Confirmar enlaces genéricos de demostración de Facebook y WhatsApp, términos desde `mapa.json`, variables necesarias de Supabase y futuro ID de GA4. **Cierre:** dependencias y responsable de entrega anotados; ninguna clave se incluye en el repositorio o los logs.

## Fase 2: MVP informativo

- [x] **T06. Preparar aplicación y rutas.** Implementar inicio, catálogo, detalle `/productos/[id]`, página de políticas y términos, y 404 personalizada. **Cierre:** rutas renderizan y los IDs inválidos y rutas inexistentes se manejan correctamente.
- [x] **T07. Implementar sistema visual adaptable.** Aplicar blanco `#FFFFFF`, verde `#2E981E`, amarillo `#FFD302`, rojo `#D42F27` y texto `#313337`, con contraste y adaptación móvil/escritorio. **Cierre:** contenido y controles son legibles, utilizables y no desbordan.
- [x] **T08. Implementar navegación y footer.** Añadir inicio, logo/nombre, enlace a contacto, enlace de blog con aviso de próxima disponibilidad y footer con año 2026. **Cierre:** enlaces funcionan desde las rutas principales y el aviso no simula una página de blog.
- [x] **T09. Construir bienvenida y catálogo.** Mostrar descripción de la tienda, recursos de marca y los nueve productos en cuadrícula adaptable; cada producto usa la imagen compartida y enlaza a su detalle. **Cierre:** datos coinciden con `mapa.json` y se ven correctamente en móvil y escritorio.
- [x] **T10. Construir detalles de producto.** Mostrar imagen compartida, nombre, precio y descripción del ID correspondiente. **Cierre:** cada detalle corresponde al producto solicitado y un ID inválido devuelve estado no encontrado.
- [x] **T11. Construir ubicación y contacto.** Mostrar dirección, html en mapa.json , redes sociales y formulario con nombre, email, teléfono y aceptación de términos. **Cierre:** dirección/enlaces coinciden con los datos disponibles y se puede consultar la política y los términos.
- [x] **T12. Validar formulario sin persistencia.** Mostrar errores concretos en un modal para campos inválidos o falta de aceptación. En esta fase no guardar datos ni afirmar que se enviaron; dejar el formulario preparado para conectarse en T17. **Cierre:** entradas inválidas se bloquean y el estado de éxito no afirma persistencia.
- [x] **T13. Aplicar SEO y accesibilidad base.** Usar metadatos de Next.js por ruta, título/descripción únicos, canonical donde corresponda, jerarquía semántica, un H1, textos alternativos y directivas robots para la 404. **Cierre:** cada página pública tiene contenido/metadatos coherentes y la 404 no se presenta como indexable.
- [x] **T14. Probar y cerrar el MVP.** Probar navegación, nueve productos, detalles, mapa, redes, políticas/términos, validación del formulario y 404 en móvil y escritorio; revisar sitemap, robots, imágenes y desbordamientos. **Cierre:** recorridos sin defectos bloqueantes; generar log de Fase 2 con cambios, pruebas, resultados y pendientes. No integrar Supabase, Vercel ni GA4 antes de este cierre.

           ## Fase 3: Integración con Supabase

- [x] **T15. Preparar Supabase y esquema mínimo.** Usar exclusivamente una tabla llamada `contactos`, con nombre, email, teléfono y fecha de registro (`created_at` o el nombre acordado). **Cierre:** esquema documentado y coincide con las variables/configuración entregadas; no crear tablas adicionales.
- [x] **T16. Proteger acceso y configuración.** Configurar variables de entorno y políticas de acceso de mínimo privilegio; nunca exponer una clave `service_role` en el cliente. **Cierre:** `.env` permanece local/no se registra en logs y las claves privadas solo se usan en servidor cuando corresponda.
- [x] **T17. Conectar el formulario.** Guardar una sola vez cada envío válido en `contactos`, incluyendo fecha de registro; comunicar éxito y errores de persistencia sin filtrar datos sensibles. **Cierre:** pruebas verifican un registro válido, rechazo de entradas inválidas/no aceptadas y manejo de error de Supabase.
- [x] **T18. Validar integración y cerrar fase.** Comprobar esquema, permisos y flujo completo en entorno de prueba. **Cierre:** datos válidos aparecen una sola vez y no hay secretos expuestos; generar log de Fase 3. No empezar despliegue productivo si esta fase no cierra.

## Fase 4: Despliegue en Vercel

- [ ] **T19. Configurar entorno de Vercel.** Añadir las variables Supabase y, antes de habilitar envíos públicos, las credenciales de Cloudflare Turnstile en la configuración segura del proyecto; definir `TURNSTILE_EXPECTED_HOSTNAME`, `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_GTM_ID` para los entornos aprobados. **Cierre:** variables disponibles solo en entornos aprobados, sin secretos en el código ni en previews públicos.
- [ ] **T20. Desplegar y validar producción.** Publicar en Vercel y probar catálogo, detalles, 404, políticas, mapa, formulario y verificación anti-bots; confirmar que el pin de Google Maps corresponde a Tiendas VH antes de publicar datos geográficos estructurados. **Cierre:** sitio accesible por HTTPS, rutas, captcha y Supabase funcionan en producción y la ubicación publicada coincide con la sucursal.
- [ ] **T21. Cerrar despliegue.** Revisar logs de despliegue y errores funcionales; generar log de Fase 4 con URL, pruebas, incidencias y pendientes, sin secretos. **Cierre:** aprobación de producción antes de instalar analítica.

## Fase 5: Google Analytics 4

- [ ] **T22. Configurar GTM y GA4 tras producción.** Cargar el contenedor GTM proporcionado solo en producción y configurar dentro de GTM la etiqueta GA4 con el ID de medición de la propiedad; respetar consentimiento/configuración aplicable. **Cierre:** etiqueta activa solo en el entorno previsto y eventos visibles en GA4.
- [ ] **T23. Instrumentar eventos.** Medir clics en Facebook, WhatsApp y productos; carga del mapa incrustado; interacción con el formulario, intentos y envíos exitosos. El iframe de Google Maps es de otro origen y no se mide el clic dentro de él. Evitar duplicados y no incluir datos personales. **Cierre:** cada evento se dispara una vez y éxito solo tras confirmar guardado en Supabase.
- [ ] **T24. Verificar analítica en producción.** Validar recepción en la propiedad GA4 correcta y revisar informes disponibles de interacción, sesiones y páginas. **Cierre:** eventos de prueba visibles y sin datos personales; generar log de Fase 5.

**Seguimiento 2026-10-30:** la responsable informó que configuró GA4 en GTM. La verificación pública aún no encuentra el contenedor en el HTML y el sitemap publicado está vacío; por eso T22-T24 siguen pendientes. Ver [log-09-2026-10-30.md](./log-09-2026-10-30.md) para resultados y siguientes pasos. No iniciar Fase 6 hasta validar eventos en GA4.

## Fase 6: Revisión final

- [ ] **T25. Ejecutar regresión integral.** Repetir recorridos de MVP, persistencia, Vercel y analítica en escritorio y móvil. **Cierre:** catálogo, formulario, mapa, redes, políticas, 404 y eventos funcionan sin defectos bloqueantes.
- [ ] **T26. Auditar calidad de publicación.** Revisar SEO, robots/sitemap, accesibilidad, rendimiento, imágenes, variables y ausencia de datos o secretos de prueba. **Cierre:** lista de comprobación completada y hallazgos corregidos o registrados.
- [ ] **T27. Documentar cierre.** Crear log final con versiones desplegadas, verificaciones realizadas, bloqueos y próximos pasos; no incluir credenciales ni datos personales. **Cierre:** trabajo y pendientes quedan entendibles para el siguiente agente.

## Convenciones SEO para cada página

1. Al inicio de la definición de contenido: metadatos SEO, título, descripción, canonical cuando corresponda, indexación y Open Graph.
2. Después: contenido visible específico, encabezados semánticos y palabras clave integradas naturalmente.
3. Al final: lista interna de palabras clave pertinentes; no generar la etiqueta HTML `meta keywords` ni repetir términos artificialmente.

El SEO se implementa gradualmente durante el MVP y se valida de nuevo en producción. Los logs se guardan por fase en `contenidos/`, con fecha, tareas cerradas, archivos/áreas modificadas, pruebas, resultados, bloqueos y siguientes pasos; nunca incluir secretos, valores de `.env` ni datos personales.