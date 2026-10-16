Documento de Requerimientos de Producto (PRD): Tiendas VH (Versión 2.0)

1. Visión del Producto y Objetivos


Nombre del Proyecto: Tiendas VH

Descripción General: Plataforma web e-commerce/catálogo informativa para las tiendas físicas Tiendas VH, diseñada para mostrar productos locales con precios accesibles, facilitar la ubicación de la sucursal mediante un mapa estático enlazado y conectar de forma directa con los clientes mediante una interfaz cálida, accesible y liderada por la mascota oficial de la marca.

Mascota Oficial de la Marca: Una entrañable señora vestida de superheroína, portando los colores corporativos de las tiendas (Verde #2E981E y Amarillo #FFD302), encargada de dar la bienvenida y guiar visualmente al usuario en la experiencia.

Ubicación de la Sucursal: Paseos de las Minas 1001, Fraccionamiento Paseos de Chávarri, C.P. 42186, Hidalgo.

Objetivo Principal: Ofrecer una experiencia de navegación sencilla y rápida que permita consultar el catálogo de 9 productos, ubicar la sucursal física, enviar datos de contacto y medir el rendimiento a través de KPIs clave de interacción.

Público Objetivo: Adultos de clase socioeconómica baja/popular que buscan productos accesibles de primera necesidad. La interfaz debe ser sumamente legible, directa y de gran contraste.

Año de Lanzamiento: 2026

Stack Tecnológico e Infraestructura:
Framework: Next.js (React)

Alojamiento y Despliegue: Vercel

Base de Datos: Firebase (para almacenamiento de leads del formulario)

Control de Versiones: GitHub

Analítica y KPIs: Google Analytics (GA4) configurado para medición de clics y tiempos de uso.

Gestión de Contenidos: Todos los textos y contenidos residen en la carpeta /contenido (en formato JSON/TS).







2. Sistema de Diseño e Identidad Visual

Paleta de Colores


Fondo General: #FFFFFF (Blanco)

Cajas / Contenedores: #2E981E (Verde)

Color de Acentos: #FFD302 (Amarillo)

Color de Impacto / Alertas: #D42F27 (Rojo)

Títulos: #313337 (Gris Oscuro / Casi Negro)

Texto General: #313337 (Gris Oscuro / Casi Negro)



Normas de Ilustración e Imagen


Productos: Exclusivamente los 9 productos contarán con fotografías reales o renderizadas de los artículos.

Ilustraciones de Apoyo (Hero y Mascota): Todas las demás ilustraciones de la página (incluyendo la ilustración principal de bienvenida y la representación de la superheroína de la tienda) deberán ser generadas por el agente de IA/diseño bajo un estilo amigable, vectorizado y alineado a los colores corporativos.

Iconografía: Iconos SVG lineales, sin relleno (stroke-only).



3. Estructura y Contenido de las Páginas

3.1 Header (Navegación Global)


Icono SVG sin relleno de inicio (Home).

Logo de Tiendas VH.

Nombre comercial: Tiendas VH.

Enlace en texto: "contacto" (anclaje que desplaza al usuario hacia el formulario de contacto).



3.2 Página Principal (/)


Sección Hero:
Izquierda: Descripción informativa breve de las tiendas (extraída de /contenido) junto con la presencia visual de la mascota oficial (la señora superheroína).

Derecha: Ilustración generada por el agente que acompaña la bienvenida.





Sección de Productos (Catálogo de 9 Artículos):
Cuadrícula de 3 filas x 3 columnas (3 arriba, 3 al centro, 3 abajo).

Tarjeta de Producto:
Imagen fotográfica del producto.

Nombre del producto en negritas, alineado a la izquierda.

Precio alineado a la izquierda.





Interacción: Al hacer clic en la imagen del producto, redirige a la página de Descripción del Producto (/productos/[id]).





Sección de Ubicación:
Izquierda: Información de la sucursal física: Paseos de las Minas 1001, Fraccionamiento Paseos de Chávarri, 42186, Hgo.

Derecha: Mapa estático en formato de imagen optimizada. La imagen cuenta con un enlace directo (<a> con target="_blank") que abre Google Maps con la ubicación exacta para que el usuario pueda trazar su ruta ("cómo llegar").





Sección de Contacto (#contacto):
Izquierda: Enlaces a redes sociales con iconos SVG sin relleno para Facebook y WhatsApp.

Derecha: Formulario de captura de datos:
Nombre

Email

Teléfono

Botón de envío ("Enviar").

Checkbox de Términos y Condiciones: Ubicado en letras pequeñas debajo del formulario.





Control de Errores del Formulario: Si el usuario intenta enviar sin aceptar los términos o con datos de email/teléfono inválidos, se despliega un Pop-up / Modal de Alerta interactivo con las correcciones requeridas.

Integración con Base de Datos: Los datos válidos se registran de forma automática en Firebase (nombre, email, telefono, fechaRegistro).







3.3 Página de Descripción de Producto (/productos/[id])


Izquierda: Imagen fotográfica en tamaño grande del producto seleccionado.

Derecha:
Nombre del producto.

Precio.

Descripción detallada del producto (cargada desde /contenido).







3.4 Página de Error Personalizada 404 (/404)


Izquierda: Número 404 en tamaño grande.

Derecha / Centro: Texto explicativo que invita al usuario a regresar a la página de inicio de forma sencilla.



3.5 Footer (Pie de Página)


Izquierda: Logo de Tiendas VH.

Centro: Nombre comercial "tiendas VH".

Derecha: Año de creación 2026.



4. Métricas de Éxito y KPIs de Negocio

Para medir el rendimiento de la plataforma y el comportamiento de la comunidad, se instrumentarán los siguientes KPIs principales a través de Google Analytics (GA4):


Clics de Interacción (Click-Through Rate / Clicks):
Medición de clics en los enlaces de redes sociales (WhatsApp y Facebook).

Clics en la imagen del mapa estático hacia Google Maps (indicador de interés en visita física).

Clics en los productos del catálogo hacia su página de detalle.

Clics y envíos exitosos del formulario de contacto.





Tiempos de Uso de la Página (Session Duration & Engagement Time):
Tiempo promedio de permanencia por sesión en la página principal y en el catálogo.

Tasa de rebote y páginas por sesión para evaluar si la información de las tiendas y la ubicación se comprende con claridad.







5. Historias de Usuario (User Stories)


HU-01: Como usuario, quiero navegar de regreso al inicio haciendo clic en el icono de la casita en cualquier momento.

HU-02: Como usuario, quiero ver la ilustración de bienvenida con la mascota superheroína para identificar rápidamente la identidad amigable de la tienda local.

HU-03: Como cliente, quiero explorar un catálogo claro de 9 productos con su foto, nombre en negritas y precio accesible.

HU-04: Como cliente, quiero hacer clic en un producto para ver su fotografía ampliada y leer su descripción completa.

HU-05: Como visitante, quiero ver la dirección física exacta (Paseos de las Minas 1001, Fraccionamiento Paseos de Chávarri) y hacer clic en la imagen del mapa para abrir la ruta en mi teléfono.

HU-06: Como usuario, quiero contactar a la tienda directamente por WhatsApp o Facebook mediante los enlaces provistos.

HU-07: Como cliente interesado, quiero rellenar el formulario de contacto con mi nombre, teléfono y correo, aceptando los términos y condiciones, para enviar mis datos de forma segura.

HU-08: Como usuario, si cometo un error al escribir mis datos o no marco los términos, quiero que aparezca un pop-up que me avise exactamente qué corregir.

HU-09: Como usuario que ingresa a una ruta equivocada, quiero visualizar una página 404 clara con un enlace directo para volver al inicio.



6. Requerimientos Funcionales


Gestión de Contenido Estático: Archivos organizados en la carpeta /contenido para alimentar descripciones, textos de la tienda y metadatos de productos.

Ilustraciones Generadas: Inserción de los recursos gráficos creados por el agente (mascota superheroína e ilustraciones de cabecera) respetando la paleta de colores corporativa.

Mapa Estático Enlazado: Uso de una imagen optimizada para el mapa de la ubicación (Paseos de las Minas 1001, Hgo.) envuelta en un enlace externo a Google Maps.

Registro en Firebase: Almacenamiento estructurado en base de datos para los leads capturados en el formulario.

Configuración de Google Analytics: Integración de eventos personalizados para medir clics en botones/enlaces clave y métricas de tiempo de sesión.



7. Pruebas y Control de Calidad (QA)


[ ] Validación Visual: Comprobar que solo los productos muestren fotografías reales y que las demás ilustraciones correspondan al estilo generado por el agente (incluyendo a la superheroína corporativa).

[ ] Mapa y Ubicación: Verificar que la dirección física sea correcta y que al hacer clic en la imagen del mapa se abra correctamente Google Maps en una pestaña nueva.

[ ] Catálogo y Detalles: Comprobar que los 9 productos muestren correctamente su imagen, nombre en negritas y precio, y que lleven a su vista detallada.

[ ] Formulario y Pop-up: Probar envíos con errores (campos vacíos, formato de correo/teléfono incorrecto, términos sin aceptar) y verificar que el pop-up de alerta aparezca correctamente.

[ ] Persistencia en Firebase: Comprobar que un formulario válido guarde los datos en la base de datos sin errores.

[ ] KPIs y Analítica: Validar que Google Analytics registre adecuadamente los clics y el tiempo de uso en las sesiones de prueba.

[ ] Footer y Elementos Estáticos: Comprobar que el footer mantenga el nombre "tiendas VH" y el año 2026.



8. Requerimientos de SEO y Rendimiento

8.1 Estructura HTML y Metadatos (SEO On-Page)


Idioma del documento: Declarar <html lang="es"> en el archivo raíz.

Etiqueta <title>: Títulos únicos y descriptivos por página optimizados con Next.js Metadata.

Meta descripción: Resúmenes breves (120-155 caracteres) enfocados en la oferta local y accesible de la tienda.

Encabezados jerárquicos: Un único <h1> por página y distribución lógica con <h2> y <h3>.

HTML semántico: Uso estricto de elementos semánticos (<header>, <nav>, <main>, <article>, <footer>).



8.2 Arquitectura de URLs y Navegación


URLs limpias en minúsculas y separadas por guiones (ej. /productos/harina-maiz).

Etiquetas <link rel="canonical"> y migas de pan (breadcrumbs) en páginas de producto.



8.3 Optimización de Imágenes


Atributos alt descriptivos en todas las fotografías de productos y gráficos de la mascota/hero.

Uso del componente <Image/> de Next.js en formato WebP con dimensiones explícitas (width y height) para garantizar un CLS menor a 0.1.



8.4 SEO Técnico y Rendimiento


Certificado SSL mediante Vercel (HTTPS).

Generación automática de sitemap.xml y configuración de robots.txt.

Control estricto de Core Web Vitals:
LCP: \le 2.5 segundos.

INP: < 200 ms.

CLS: < 0.1.
# Consideraciones 
Para SEO se debe regionalizar la pagina para Hidalgo Mexico
Se agregara un apartado de blogs a futuro, por ahora solo deja el link y que muestre un pop-up diciendo que pronto serra añadida esa solicitud 
Se debe generar una pagina que describa los politicas y terminos 
Por cuestionnes de tiempo se usara una sola imagen para los productos, esta caracteristica sera cambiada 
tambien es importante mencionar que el SEo se debe aplicar de menra gradual por cada fase 
Dentro de la carpeta contenidos, hay un archivo json llamado mapas, ahi se muestran los textos sugeridos para la pagina, icono, e productos
La paginas era un catalogo informativo, debido que la surcusal es fisica
El mapa de google maps esta en contenidos como "vistaMapa.jpg"
el link esta en el archivo mapa.json 

El responsable de la base de datos le proporcionara los datos que necesite en el archivo .env. Se iran mostrando las claves segun el proyecto se desarolle por seguridad 

El proyecto ya esta en un repositorio git hub, es crucial que no subas el archivo .env





