import Image from "next/image";
import Link from "next/link";
import { OffersCarousel } from "@/components/offers-carousel";
import { blogPosts } from "@/lib/blog-data";

export function BlogSection() {
  return (
    <section
      aria-labelledby="blog-offers-title"
      className="blog-offers-section"
      id="blog"
    >
      <div className="shell blog-offers-grid">
        <div>
          <p className="eyebrow">Ahorra en casa</p>
          <h2 id="blog-offers-title">Ofertas de esta semana</h2>
          <OffersCarousel />
          <p className="offers-disclaimer">
            Catálogo informativo. Precios y disponibilidad sujetos a cambio.
          </p>
        </div>
        <div>
          <p className="eyebrow">Ideas para tu hogar</p>
          <h2>Consejos para la despensa</h2>
          <div className="blog-list">
            {blogPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <h3>{post.title}</h3>
                <div className="blog-card-row">
                  <Image
                    alt={post.imageAlt}
                    className="blog-card-image"
                    sizes="(max-width: 800px) 65vw, 22vw"
                    src={post.image}
                  />
                  <Link
                    aria-label={`Leer: ${post.title}`}
                    className="button button-primary blog-read-button"
                    href={`/blog/${post.slug}`}
                  >
                    Leer <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}