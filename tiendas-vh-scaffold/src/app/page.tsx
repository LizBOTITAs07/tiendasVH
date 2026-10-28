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
            <iframe
              className="map-frame"
              src={store.mapEmbedUrl}
              title={`Ubicación de ${store.name} en Google Maps`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <nav className="social-links" aria-label="Redes sociales">
              <span>Nuestras redes:</span>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="social-icon"
                  focusable="false"
                >
                  <path
                    fill="currentColor"
                    d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z"
                  />
                </svg>
              </a>
              <a
                href="https://www.whatsapp.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="social-icon"
                  focusable="false"
                >
                  <path
                    d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-5a8.2 8.2 0 1 1 16-3.2Z"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M8.5 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.1.6-1.8.4-1-.2-2.3-.8-3.7-2.1-1.2-1.1-2-2.5-2.2-3.5-.2-.9.1-1.6.6-2.4Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </nav>
          </div>
          <div className="contact-form-panel">
            <h3>Contáctanos</h3>
            <p>
              Déjanos tus datos y nos pondremos en contacto contigo.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
