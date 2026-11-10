"use client";

import Image from "next/image";
import { useState } from "react";
import { formatPrice, products } from "@/lib/store-data";

const offers = products.slice(0, 3);

export function OffersCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const offer = offers[activeIndex];

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + offers.length) % offers.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % offers.length);
  }

  return (
    <div
      aria-label="Ofertas semanales"
      aria-roledescription="carrusel"
      className="offers-carousel"
    >
      <article
        aria-label={`${activeIndex + 1} de ${offers.length}`}
        aria-roledescription="diapositiva"
        className="offer-slide"
        key={offer.id}
      >
        <Image
          alt={`Imagen de prueba para ${offer.name}`}
          className="offer-image"
          priority={activeIndex === 0}
          sizes="(max-width: 800px) 90vw, 35vw"
          src={offer.image}
        />
        <div className="offer-copy" aria-live="polite">
          <p>Selección de la semana</p>
          <h3>{offer.name}</h3>
          <p className="offer-price">{formatPrice(offer.price)}</p>
        </div>
      </article>
      <div className="offer-controls">
        <div className="offer-dots" aria-label="Elegir oferta">
          {offers.map((item, index) => (
            <button
              aria-label={`Mostrar oferta ${index + 1}: ${item.name}`}
              aria-pressed={index === activeIndex}
              className="offer-dot"
              key={item.id}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
        <div className="offer-control-buttons">
          <button
            aria-label="Oferta anterior"
            className="offer-arrow"
            onClick={showPrevious}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            aria-label="Oferta siguiente"
            className="offer-arrow"
            onClick={showNext}
            type="button"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}