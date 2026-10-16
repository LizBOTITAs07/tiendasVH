# Plan de Actividades - Tiendas VH

## Objetivo

Organizar la implementación de Tiendas VH por fases. Cada fase define actividades y requisitos mínimos verificables para considerar que está terminada, de acuerdo con el PRD y la información disponible en `contenidos/mapa.json`.

## Fase 1: Preparación y definición de insumos

**Actividades mínimas**

- Confirmar que el proyecto utilizará Next.js, Firebase, Google Analytics 4 y Vercel, con el código fuente en GitHub.
- Revisar y validar los textos, precios, descripciones, dirección y enlace de Google Maps existentes en `contenidos/mapa.json`.
- Reunir las fotografías de los nueve productos y las ilustraciones de bienvenida y mascota requeridas por el PRD.
- Obtener los enlaces oficiales de Facebook y WhatsApp, el texto y destino de Términos y Condiciones, la configuración de Firebase y el identificador de medición de GA4.
- Resolver la diferencia de ruta entre `/contenido`, mencionada en el PRD, y la carpeta existente `contenidos/`.

**Requisitos mínimos para cerrar la fase**

- Los datos del catálogo están confirmados y completos para los nueve productos.
- Los recursos visuales y las configuraciones externas están disponibles, o se registran como bloqueos antes de integrar las funciones correspondientes.
- Está definida una única ruta de referencia para cargar los contenidos.

## Fase 2: Base técnica e identidad global

**Actividades mínimas**

- Preparar la aplicación Next.js y su estructura de páginas y componentes.
- Implementar la paleta del PRD: blanco `#FFFFFF`, verde `#2E981E`, amarillo `#FFD302`, rojo `#D42F27` y texto `#313337`.
- Crear la navegación global con icono de inicio, logo, nombre comercial y enlace «contacto» hacia el formulario.
- Crear el pie de página con logo, nombre comercial y año 2026.
- Mantener los textos y datos del sitio en la carpeta de contenidos acordada.

**Requisitos mínimos para cerrar la fase**

- La navegación y el pie de página se muestran en las páginas principales y funcionan en móvil y escritorio.
- El icono de inicio regresa a la página principal y «contacto» desplaza al formulario.
- La interfaz conserva los colores definidos y presenta texto legible y de alto contraste.

## Fase 3: Página principal y catálogo

**Actividades mínimas**

- Construir la página principal con la bienvenida, descripción de la tienda e ilustración de la mascota superheroína.
- Mostrar los nueve productos en una cuadrícula de tres columnas por tres filas en escritorio, adaptada a pantallas pequeñas.
- Presentar en cada producto su fotografía, nombre en negritas y precio.
- Enlazar la imagen de cada producto con su página `/productos/[id]`.
- Crear la página de detalle con imagen grande, nombre, precio y descripción correspondiente.

**Requisitos mínimos para cerrar la fase**

- Los nueve productos coinciden con los datos confirmados en contenidos y cada uno abre el detalle correcto.
- Las páginas de detalle muestran la información del producto seleccionado, sin datos de otro producto.
- Los productos usan fotografías reales o renderizadas; las ilustraciones de apoyo mantienen el estilo amigable y los colores de marca.
- La cuadrícula y los detalles se pueden consultar sin desbordamientos en móvil y escritorio.

## Fase 4: Ubicación y contacto

**Actividades mínimas**

- Mostrar la dirección de la sucursal y una imagen optimizada del mapa.
- Enlazar el mapa a la ubicación exacta en Google Maps y abrir el enlace en otra pestaña.
- Agregar enlaces de Facebook y WhatsApp con iconos SVG lineales, sin relleno.
- Construir el formulario con nombre, correo, teléfono, aceptación de Términos y Condiciones y botón «Enviar».
- Validar los campos y la aceptación de términos; mostrar un modal que indique qué debe corregir el usuario.
- Guardar en Firebase los envíos válidos con nombre, email, teléfono y fecha de registro.

**Requisitos mínimos para cerrar la fase**

- La dirección coincide con la proporcionada en el PRD y el mapa abre el enlace configurado.
- No se envía el formulario si faltan datos, el correo o teléfono son inválidos, o no se aceptaron los términos.
- Los errores se explican en el modal; los datos válidos se registran en Firebase con los cuatro campos definidos.
- Las credenciales privadas de Firebase no quedan expuestas en el código cliente.

## Fase 5: Página 404 y medición

**Actividades mínimas**

- Crear una página 404 con el número, un mensaje claro y un enlace para volver al inicio.
- Configurar GA4 para medir clics en Facebook, WhatsApp, el mapa y los productos, además de interacciones y envíos exitosos del formulario.
- Verificar la medición de permanencia, tasa de rebote y páginas por sesión mediante GA4.

**Requisitos mínimos para cerrar la fase**

- Una ruta inexistente muestra la página 404 personalizada y permite regresar al inicio.
- Los eventos definidos se registran una sola vez por interacción y se distinguen los envíos exitosos de los intentos fallidos.
- La propiedad de GA4 recibe datos de prueba y permite consultar las métricas de uso establecidas en el PRD.

## Fase 6: Verificación y publicación

**Actividades mínimas**

- Probar los recorridos principales: inicio, catálogo, detalle de producto, ubicación, contacto y ruta inexistente.
- Revisar visualización, navegación, enlaces y formulario en móvil y escritorio.
- Confirmar que no se publican datos de prueba y que las configuraciones de Firebase y GA4 corresponden al entorno de producción.
- Desplegar en Vercel y comprobar la versión publicada.

**Requisitos mínimos para cerrar la fase**

- Los nueve productos, los enlaces externos, el formulario, el mapa y la página 404 funcionan en el sitio publicado.
- No hay errores que impidan completar los recorridos descritos en el PRD.
- El sitio publicado es accesible y las mediciones y el registro de leads apuntan a las configuraciones de producción.

## Consideraciones y dependencias

- El PRD no incluye los enlaces de redes sociales, el contenido de Términos y Condiciones, las credenciales o configuración de Firebase, ni el identificador de GA4; deben proporcionarse antes de validar esas integraciones.
- El archivo `mapa.json` contiene los datos de los productos, la ubicación y el enlace al mapa, pero no confirma que estén disponibles las imágenes individuales de los productos ni las ilustraciones de marca.
- No se deben sustituir datos o recursos faltantes por valores inventados. Si una dependencia no está disponible, se registra como bloqueo y no se da por terminada la fase que depende de ella.
- El alcance mínimo de este plan se limita a las páginas, interacciones e indicadores descritos en el PRD.