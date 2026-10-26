import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { formatPrice, getProductById, products, store } from "@/lib/store-data";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      ...createPageMetadata(
        "Producto no encontrado",
        `El producto solicitado no está en el catálogo de ${store.name}.`,
        `/productos/${id}`,
      ),
    };
  }

  return createPageMetadata(
    product.name,
    `${product.description} Disponible en el catálogo informativo de ${store.name} en Hidalgo.`,
    `/productos/${product.id}`,
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="shell page-content">
      <Link className="back-link" href="/productos">
        <span aria-hidden="true">←</span> Volver al catálogo
      </Link>
      <article className="product-detail">
        <div className="detail-image-wrap">
          <Image
            src={product.image}
            alt={`Imagen de ${product.name}`}
            className="detail-image"
            priority
            sizes="(max-width: 700px) 90vw, 50vw"
          />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">Detalle del producto</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <p className="availability-note">
            Catálogo informativo. Confirma precio y disponibilidad directamente
            en la sucursal.
          </p>
          <Link className="button button-primary" href="/productos">
            Explorar catálogo
          </Link>
        </div>
      </article>
    </main>
  );
}
