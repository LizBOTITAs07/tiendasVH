import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página solicitada no existe.",
};

export default function NotFound() {
  return (
    <main className="shell not-found">
      <p className="eyebrow">Error 404</p>
      <h1>No encontramos esa página</h1>
      <p>Revisa la dirección o regresa al inicio para continuar explorando.</p>
      <Link className="button button-primary" href="/">
        Volver al inicio
      </Link>
    </main>
  );
}
