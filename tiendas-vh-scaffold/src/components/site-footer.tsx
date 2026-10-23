import Link from "next/link";
import { store } from "@/lib/store-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-content">
        <div>
          <p className="footer-brand">{store.name}</p>
          <p>Catálogo informativo. Precios y disponibilidad sujetos a cambio.</p>
        </div>
        <div className="footer-links">
          <Link href="/politicas-y-terminos">Políticas y términos</Link>
          <Link href="/#contacto">Contacto</Link>
          <Link href="/#blog">Blog</Link>
        </div>
        <p id="blog" className="blog-notice">
          Blog: próximamente.
        </p>
        <p className="copyright">© 2026 {store.name}</p>
      </div>
    </footer>
  );
}
