# Tiendas VH

**Demo en vivo / Live Demo:** [https://tiendas-vh.vercel.app](https://tiendas-vh.vercel.app)

---

## Español

### Descripción del Proyecto
Tiendas VH es una aplicación web desarrollada exclusivamente con fines académicos y de demostración para estrategias de mercadotecnia digital. El sitio representa una tienda ficticia e incluye una página de aterrizaje (landing page), una sección de artículos tipo blog y un formulario interactivo de contacto y comentarios.

### Características Principales
* **Optimización para Motores de Búsqueda (SEO):** Implementación de metadatos estructurados y etiquetas semánticas orientadas al posicionamiento orgánico de la tienda ficticia.
* **Analítica Web:** Integración de Google Analytics mediante etiquetas (Google Tag) para el seguimiento y registro de eventos de interacción de los usuarios dentro de la plataforma.
* **Formulario de Contacto y Geolocalización:** Recolección de datos de prospectos incluyendo nombre, teléfono, correo electrónico y selección de colonia directamente mediante un mapa interactivo.
* **Seguridad Anti-Bots:** Implementación de Cloudflare Turnstile para validar la autenticidad del tráfico. La verificación de "no soy un robot" se ejecuta de manera automática y transparente mediante un token en el dispositivo del usuario, evitando el envío automatizado de mensajes (spam) hacia la base de datos.

### Arquitectura y Stack Tecnológico
* **Framework:** Next.js
* **Lenguaje:** TypeScript
* **Base de Datos:** Supabase
* **Despliegue y Hosting:** Vercel
* **Seguridad:** Cloudflare Turnstile
* **Analítica:** Google Analytics (Google Tag)

### Consideraciones de Seguridad (Supabase y Cloudflare)
Para la comunicación con la base de datos desde el cliente, la aplicación utiliza la clave pública (`publishable key` / `anon key`) de Supabase. Dado que esta clave está expuesta en el frontend, la protección contra abusos y saturación de registros se delega a la validación del token de Cloudflare Turnstile antes de procesar cualquier inserción desde el formulario.

### Variables de Entorno Requeridas
Para ejecutar este proyecto de manera local, configure las siguientes variables en un archivo `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_publishable_key_de_supabase
NEXT_PUBLIC_CLOUDFLARE_SITE_KEY=tu_site_key_de_cloudflare
CLOUDFLARE_SECRET_KEY=tu_secret_key_de_cloudflare
NEXT_PUBLIC_GA_ID=tu_id_de_google_analytics
```

### Instalación y Ejecución Local

1. Clonar el repositorio:
   ```bash
   git clone <url-del-repositorio>
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

---

## English

### Project Description
Tiendas VH is a web application developed exclusively for academic and demonstration purposes in the field of digital marketing. The site represents a fictional retail store and features a landing page, a blog section, and an interactive contact and feedback form.

### Key Features
* **Search Engine Optimization (SEO):** Implementation of structured metadata and semantic tags tailored for the organic search positioning of the fictional store.
* **Web Analytics:** Google Analytics integration via Google Tag to track and log user interaction events across the platform.
* **Contact Form and Geolocation:** Lead data collection including name, phone number, email address, and neighborhood (colonia) selection directly through an interactive map.
* **Anti-Bot Security:** Implementation of Cloudflare Turnstile to validate traffic authenticity. The "I am not a robot" verification runs automatically and seamlessly via a device-level token, preventing automated spam submissions to the database.

### Architecture and Tech Stack
* **Framework:** Next.js
* **Language:** TypeScript
* **Database:** Supabase
* **Deployment & Hosting:** Vercel
* **Security:** Cloudflare Turnstile
* **Analytics:** Google Analytics (Google Tag)

### Security Considerations (Supabase & Cloudflare)
For client-side database communication, the application uses Supabase's public key (`publishable key` / `anon key`). Because this key is exposed on the frontend, protection against abuse and automated flooding is enforced by validating the Cloudflare Turnstile token prior to processing any form submission.

### Required Environment Variables
To run this project locally, configure the following variables in a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
NEXT_PUBLIC_CLOUDFLARE_SITE_KEY=your_cloudflare_site_key
CLOUDFLARE_SECRET_KEY=your_cloudflare_secret_key
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### Installation and Local Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```