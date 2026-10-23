import storeContent from "../../../contenidos/mapa.json";
import logoImage from "../../../contenidos/VHLogo.png";
import mascotImage from "../../../contenidos/mascota-vh.svg";
import productImage from "../../../contenidos/productos.jpg";
import mapImage from "../../../contenidos/vistaMapa.jpg";

type ProductContent = {
  nombre: string;
  precio: number;
  descripcion: string;
};

function isProductContent(value: unknown): value is ProductContent {
  return (
    typeof value === "object" &&
    value !== null &&
    "nombre" in value &&
    typeof value.nombre === "string" &&
    "precio" in value &&
    typeof value.precio === "number" &&
    "descripcion" in value &&
    typeof value.descripcion === "string"
  );
}

export const store = {
  name: storeContent.nombre,
  address: storeContent.ubicacion,
  mapsUrl: storeContent.linkMaps,
  mapEmbedUrl: getMapEmbedUrl(storeContent.mapaHTML),
  terms: storeContent.terminosCondiciones,
  logo: logoImage,
  mascot: mascotImage,
  mapImage,
};

function getMapEmbedUrl(embedHtml: string) {
  const source = embedHtml.match(/<iframe\b[^>]*\bsrc="([^"]+)"/i)?.[1];

  if (!source) {
    throw new Error("No se encontró la URL del mapa en contenidos/mapa.json.");
  }

  return source;
}

export const products = Object.entries(storeContent.contenido)
  .filter(
    (entry): entry is [string, ProductContent] =>
      isProductContent(entry[1]),
  )
  .map(([id, product]) => ({
    id,
    name: product.nombre,
    price: product.precio,
    description: product.descripcion,
    image: productImage,
  }));

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(price);
}
