"use client";

import { trackEvent } from "@/lib/analytics";

export function TrackedMapEmbed({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  return (
    <iframe
      className="map-frame"
      src={src}
      title={title}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      onLoad={() => trackEvent("map_embed_loaded")}
    />
  );
}

export function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Redes sociales">
      <span>Nuestras redes:</span>
      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        title="Facebook"
        onClick={() => trackEvent("social_click", { network: "facebook" })}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="social-icon"
          focusable="false"
        >
          <path
            fill="currentColor"
            d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z"
          />
        </svg>
      </a>
      <a
        href="https://www.whatsapp.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        onClick={() => trackEvent("social_click", { network: "whatsapp" })}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="social-icon"
          focusable="false"
        >
          <path
            d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-5a8.2 8.2 0 1 1 16-3.2Z"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
          <path
            d="M8.5 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.1.6-1.8.4-1-.2-2.3-.8-3.7-2.1-1.2-1.1-2-2.5-2.2-3.5-.2-.9.1-1.6.6-2.4Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </nav>
  );
}
