import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ProductCard } from "@/components/product-card";
import { products, store } from "@/lib/store-data";

export default function Home() {
  return (
    <main>
      <section className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow">Bienvenido a {store.name}</p>
          <h1>
            Lo esencial para tu día, <span>cerca de ti.</span>
          </h1>
          <p>
            Conoce nuestra selección de productos para el hogar y consulta la
            información disponible en el catálogo. Visítanos en{" "}
            {store.address}
          </p>
          <Link className="button button-primary" href="/productos">
            Explorar catálogo
          </Link>
        </div>
        <div className="hero-art">
          <Image
            src={store.mascot}
            alt={`Mascota de ${store.name}`}
            className="mascot-image"
            priority
          />
        </div>
      </section>

      <section className="shell catalog-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <p className="eyebrow">Selección de la tienda</p>
          <h2 id="featured-title">Productos destacados</h2>
          <p>
            Consulta productos, precios y descripciones del catálogo
            informativo.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section
        className="shell contact-section"
        id="contacto"
        aria-labelledby="contact-title"
      >
        <header className="section-heading">
          <p className="eyebrow">Visítanos</p>
          <h2 id="contact-title">Ubicación y contacto</h2>
          <p>{store.address}</p>
        </header>
        <div className="contact-grid">
          <div className="location-card">
            <a
              className="map-image-link"
              href={store.mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir ubicación en Google Maps"
            >
              <Image
                src={store.mapImage}
                alt={`Mapa de ubicación de ${store.name}`}
                className="map-image"
                sizes="(max-width: 700px) 90vw, 50vw"
              />
            </a>
            <iframe
              className="map-frame"
              src={store.mapEmbedUrl}
              title={`Ubicación de ${store.name} en Google Maps`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a
              className="text-link"
              href={store.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir ubicación en Google Maps
            </a>
            <nav className="social-links" aria-label="Redes sociales">
              <span>Nuestras redes:</span>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </nav>
          </div>
          <div className="contact-form-panel">
            <h3>Contáctanos</h3>
            <p>
              Completa el formulario de demostración. Aún no guarda ni envía
              información.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
