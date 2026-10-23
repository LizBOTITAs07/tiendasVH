import Image from "next/image";
import Link from "next/link";
import { store } from "@/lib/store-data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-content">
        <Link className="brand" href="/" aria-label={`${store.name}, inicio`}>
          <Image
            src={store.logo}
            alt=""
            className="brand-logo"
            priority
          />
          <span>{store.name}</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <Link href="/productos">Catálogo</Link>
          <Link href="/#contacto">
            Contacto
          </Link>
          <Link href="/#blog">Blog</Link>
        </nav>
      </div>
    </header>
  );
}
