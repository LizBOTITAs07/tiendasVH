import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { createPageMetadata } from "@/lib/metadata";
import { products, store } from "@/lib/store-data";

export const metadata: Metadata = createPageMetadata(
  "Catálogo",
  `Consulta ${products.length} productos y precios de ${store.name}. Visita nuestra sucursal en Hidalgo.`,
  "/productos",
);

export default function ProductsPage() {
  return (
    <main className="shell page-content">
      <header className="section-heading">
        <p className="eyebrow">Productos</p>
        <h1>Catálogo</h1>
        <p>Explora los productos disponibles en nuestro catálogo informativo.</p>
      </header>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
