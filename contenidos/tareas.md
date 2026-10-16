# Tareas de Implementación - Tiendas VH

> Checklist de trabajo alineado con `plan-Actividades.md`. Completar las tareas en orden y no marcar una fase como terminada mientras sus criterios de aceptación sigan pendientes.
IMPORTANTE: El prpyecto se va a desarollar como MVP despues la conexion con superbase, se sube a vercel y finalmente se añade el tag de google analytics
La base de datos solo va a tener una tabla, llamada contactos, donde se añaden los nombres, telefonos y correos

El proyecto va a tener modificaiones futuras por ello es importante documentar cin los logs por cada fase 
Si el proyecto es exitoso, se puede añadir un apartado de blogs y mandar emails de la base de datos. Mas sin embrago lo primero que se debe realizar es el MVP, este abarca todas las fases 
## Fase 1: Preparación y definición de insumos

- [ ] **T01. Confirmar stack y estructura del proyecto.** Verificar Next.js, Firebase, GA4, Vercel y GitHub. **Cierre:** las herramientas y entornos están definidos.
- [x] **T02. Validar el contenido existente.** Revisar nombres, precios, descripciones de los nueve productos, dirección y enlace de Maps en `mapa.json`. **Cierre:** los datos son correctos y están completos.
- [ ] **T03. Resolver la ubicación de contenidos.** Acordar la ruta definitiva de contenidos, considerando que el PRD refiere `/contenido` y la carpeta actual es `contenidos/`. **Cierre:** el equipo usa una sola ruta.
- [ ] **T04. Preparar los recursos visuales académicos.** Usar una sola imagen compartida para representar los productos en catálogo y detalles; generar con el agente la mascota y la ilustración de bienvenida. **Cierre:** la imagen compartida está disponible y la mascota/ilustración generadas respetan la identidad visual.
- [ ] **T05. Recopilar configuraciones externas.** Usar `https://www.facebook.com/` y `https://www.whatsapp.com/` como enlaces genéricos de demostración, ya que el sitio es académico y no hay cuentas oficiales; proporcionar la configuración de superbase y el ID de medición de GA4; integrar los términos de `mapa.json`. **Cierre:** los enlaces y los IDs están confirmados, las credenciales se guardan de forma segura y el texto de términos está disponible para el formulario.

## Fase 2: Base técnica, identidad y estructura SEO

- [ ] **T06. Preparar la aplicación y sus rutas.** Crear la estructura acordada en Next.js para inicio, detalle de producto y página 404. **Cierre:** las rutas base renderizan correctamente.
- [ ] **T07. Implementar estilos globales.** Aplicar la paleta del PRD, tipografía legible, contraste y adaptación a móvil y escritorio. **Cierre:** los componentes globales respetan el sistema visual.
- [ ] **T08. Implementar navegación y pie de página.** Añadir inicio, logo, nombre, ancla de contacto y footer con año 2026. **Cierre:** los enlaces navegan al destino esperado en todas las páginas.
- [ ] **T09. Definir una plantilla de metadatos SEO.** Centralizar generación de título, descripción, URL canónica, robots y Open Graph para redes; usar la API de metadatos de Next.js. **Cierre:** las páginas no duplican etiquetas manualmente y cada ruta puede definir sus propios valores.
- [ ] **T10. Establecer estructura SEO para contenidos.** Ordenar los datos de cada contenido como `seo` (etiquetas y metadatos), contenido de la página y `palabrasClave` al final. **Cierre:** la estructura está documentada y se aplica de manera uniforme; el orden organiza los datos, mientras que los metadatos se renderizan en `<head>`.

## Fase 3: Inicio, catálogo y detalle de productos

- [ ] **T11. Construir el hero de inicio.** Mostrar descripción de la tienda, mascota e ilustración de bienvenida generadas por el agente. **Cierre:** los recursos corresponden a la identidad de marca y se adaptan a móvil.
- [ ] **T12. Construir el catálogo.** Presentar los nueve productos con la misma imagen compartida, nombre en negritas y precio en cuadrícula responsive. **Cierre:** aparecen los nueve productos y cada imagen enlaza al detalle correcto.
- [ ] **T13. Implementar páginas de detalle.** Mostrar la imagen compartida, nombre, precio y descripción según el ID del producto. **Cierre:** cada ruta carga la información correcta y una ruta de producto inválida se maneja de forma clara.
- [ ] **T14. Añadir SEO específico para inicio y productos.** Definir título y descripción únicos, URL canónica y vista previa social; generar metadata de producto desde sus datos. **Cierre:** no hay títulos ni descripciones genéricos o duplicados entre productos.
- [ ] **T15. Aplicar SEO on-page y accesibilidad.** Usar una jerarquía correcta de encabezados, enlaces descriptivos y texto alternativo fiel a las imágenes compartidas y a la mascota; incorporar palabras clave de forma natural en títulos y contenido visible. **Cierre:** cada página tiene un H1 claro y las imágenes tienen texto alternativo útil, sin atribuir a la imagen compartida detalles que no muestra.
- [ ] **T16. Revisar las palabras clave por página.** Registrar al final de cada contenido las palabras clave pertinentes para esa página y comprobar que reflejen su contenido real. **Cierre:** no se repiten listas genéricas ni se fuerzan palabras clave en el texto.

## Fase 4: Ubicación y contacto

- [ ] **T17. Implementar ubicación y mapa.** Mostrar dirección e imagen optimizada enlazada a Google Maps en una pestaña nueva. **Cierre:** la dirección coincide con la confirmada y el enlace abre la ubicación correcta.
- [ ] **T18. Implementar enlaces sociales.** Añadir Facebook y WhatsApp con iconografía SVG lineal y usar los enlaces genéricos acordados para la demostración académica. **Cierre:** ambos enlaces funcionan en móvil y escritorio y no se presentan como cuentas oficiales de la tienda.
- [ ] **T19. Implementar y validar el formulario.** Capturar nombre, email, teléfono y aceptación de los términos cargados desde `mapa.json`; mostrar modal con errores concretos. **Cierre:** el usuario puede consultar los términos y no se envían datos inválidos ni sin aceptación.
- [ ] **T20. Integrar el registro en Firebase.** Guardar nombre, email, teléfono y fecha de registro; proteger credenciales y reglas de acceso. **Cierre:** un envío válido se guarda una sola vez y las credenciales privadas no se exponen.
- [ ] **T21. Revisar indexación de contenido útil.** Confirmar que la página principal, catálogo y detalles pueden indexarse y tienen metadatos; excluir rutas que no aporten resultados de búsqueda, como formularios de confirmación si existieran. **Cierre:** las directivas robots coinciden con el propósito de cada página.

## Fase 5: Página 404 y analítica

- [ ] **T22. Crear la página 404.** Mostrar el código, un mensaje y un enlace al inicio. **Cierre:** una URL inexistente presenta la página personalizada.
- [ ] **T23. Configurar metadatos de la página 404.** Evitar su indexación y no asignarle una URL canónica que la haga parecer una página válida. **Cierre:** el estado HTTP y las directivas evitan indexación incorrecta.
- [ ] **T24. Instrumentar eventos de GA4.** Medir clics en Facebook, WhatsApp, mapa y productos, además de interacción y envío exitoso del formulario. **Cierre:** cada evento se dispara una vez y distingue éxito de intento fallido.
- [ ] **T25. Verificar métricas de uso.** Comprobar duración/tiempo de interacción, tasa de rebote y páginas por sesión en GA4. **Cierre:** las métricas se reciben en la propiedad correcta.

## Fase 6: Verificación, SEO técnico y publicación

- [ ] **T26. Probar recorridos funcionales.** Verificar inicio, nueve productos, detalles, mapa, redes, formulario y 404 en móvil y escritorio. **Cierre:** se completan los recorridos sin errores bloqueantes.
- [ ] **T27. Auditar metadatos y contenido SEO.** Revisar títulos, descripciones, canonical, Open Graph, robots, encabezados, textos alternativos y palabras clave por ruta. **Cierre:** valores únicos y correctos, sin metadatos faltantes o contenido engañoso.
- [ ] **T28. Verificar indexación técnica.** Configurar y revisar `robots.txt` y sitemap XML para incluir únicamente rutas públicas válidas; comprobar que las páginas indexables no estén bloqueadas. **Cierre:** sitemap y reglas corresponden a las rutas publicadas.
- [ ] **T29. Revisar rendimiento y presentación.** Comprobar imágenes optimizadas, carga y ausencia de desbordamientos en móvil y escritorio. **Cierre:** recursos principales cargan correctamente y el contenido se puede leer y navegar.
- [ ] **T30. Validar configuración de producción.** Confirmar que Firebase y GA4 apuntan a producción y que no se publican datos de prueba. **Cierre:** integraciones productivas verificadas.
- [ ] **T31. Desplegar en Vercel y hacer revisión final.** Publicar y comprobar rutas, formulario, analítica y metadatos en el dominio final. **Cierre:** el sitio público funciona y puede rastrearse según las directivas definidas.

## Convenciones SEO para cada página

1. **Al inicio de la definición de contenido:** metadatos SEO: título, descripción, URL canónica, directiva de indexación y datos para compartir (Open Graph).
2. **Después:** contenido visible, original y específico de la página, con encabezados semánticos y palabras clave integradas naturalmente.
3. **Al final:** lista interna de palabras clave relacionadas con esa página, para organización editorial y revisión.

Las palabras clave sirven para orientar el contenido; no se debe depender de la etiqueta HTML `meta keywords`, que los buscadores principales no utilizan como señal de posicionamiento. Las palabras clave tampoco deben repetirse de forma artificial.