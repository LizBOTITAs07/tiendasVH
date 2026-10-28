"use client";

import Image from "next/image";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { formatPrice, type products } from "@/lib/store-data";

type Product = (typeof products)[number];

export function ProductCard({ product }: { product: Product }) {
  function trackProductSelection() {
    trackEvent("product_select", {
      item_id: product.id,
      item_name: product.name,
    });
  }

  return (
    <article className="product-card">
      <Link
        href={`/productos/${product.id}`}
        className="product-image-link"
        aria-label={`Ver ${product.name}`}
        onClick={trackProductSelection}
      >
        <Image
          src={product.image}
          alt={`Imagen de ${product.name}`}
          className="product-image"
          sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw"
        />
      </Link>
      <div className="product-card-content">
        <h3>
          <Link
            href={`/productos/${product.id}`}
            onClick={trackProductSelection}
          >
            {product.name}
          </Link>
        </h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <Link
          className="text-link"
          href={`/productos/${product.id}`}
          onClick={trackProductSelection}
        >
          Ver detalle <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
