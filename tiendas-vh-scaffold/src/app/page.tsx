import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { BlogSection } from "@/components/blog-section";
import { SocialLinks, TrackedMapEmbed } from "@/components/location-widgets";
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

      <BlogSection />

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
            <TrackedMapEmbed
              src={store.mapEmbedUrl}
              title={`Ubicación de ${store.name} en Google Maps`}
            />
            <SocialLinks />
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
