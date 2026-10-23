import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { store } from "@/lib/store-data";

export const metadata: Metadata = createPageMetadata(
  "Políticas y términos",
  `Consulta los términos y condiciones de uso de ${store.name}.`,
  "/politicas-y-terminos",
);

export default function PoliciesPage() {
  return (
    <main className="shell page-content legal-content">
      <p className="eyebrow">Información del sitio</p>
      <h1>{store.terms.titulo}</h1>
      {store.terms.contenido.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </main>
  );
}
