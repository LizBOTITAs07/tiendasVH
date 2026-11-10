import productImage from "../../../contenidos/productos.jpg";

export const blogPosts = [
  {
    slug: "menus-para-hacer-rendir-la-despensa",
    title: "Guía de menús para hacer rendir la despensa",
    description:
      "Organiza comidas sencillas, aprovecha lo que ya tienes y planea tus compras para hacer rendir la despensa en Hidalgo, México.",
    intro:
      "Un menú flexible ayuda a aprovechar mejor los ingredientes que ya están en casa y a comprar solo lo que hace falta. No tiene que ser complicado: empieza con tus horarios, tus platillos habituales y un presupuesto definido.",
    sections: [
      {
        heading: "Haz inventario antes de comprar",
        body: "Revisa alacena, refrigerador y congelador. Anota los productos que conviene usar primero y piensa en dos o tres comidas que los aprovechen. Así reduces compras repetidas y puedes preparar una lista más clara.",
      },
      {
        heading: "Planea ingredientes que se puedan combinar",
        body: "Elige una base como arroz, pasta o frijoles y combínala de distintas maneras durante la semana. Agrega verduras disponibles y alguna proteína según las preferencias de tu familia; variar los acompañamientos ayuda a no repetir el mismo plato.",
      },
      {
        heading: "Deja espacio para cambiar el plan",
        body: "Aparta una comida para aprovechar sobras que se hayan refrigerado correctamente. Ajusta el menú a las ofertas, la temporada y lo que realmente consume tu hogar, sin comprar de más solo porque algo está en promoción.",
      },
    ],
    image: productImage,
    imageAlt: "Imagen de prueba genérica para los productos de Tiendas VH",
  },
  {
    slug: "hacks-para-conservar-viveres",
    title: "Hacks para conservar víveres",
    description:
      "Consejos prácticos para ordenar, proteger y aprovechar los víveres del hogar con recomendaciones útiles para familias de Hidalgo.",
    intro:
      "Un espacio ordenado facilita encontrar los víveres y recordar cuáles deben usarse primero. Estos hábitos sencillos ayudan a cuidar tus compras; sigue siempre las indicaciones de conservación del empaque.",
    sections: [
      {
        heading: "Mantén la despensa seca y ordenada",
        body: "Guarda los productos en un lugar limpio, fresco y sin humedad, lejos de la luz directa y de fuentes de calor. Usa recipientes limpios y secos que cierren bien cuando el empaque original lo permita.",
      },
      {
        heading: "Etiqueta y rota los productos",
        body: "Anota la fecha de apertura cuando sea útil y coloca al frente lo que debes consumir primero. Cuando acomodes una compra nueva, deja atrás los productos con fecha posterior para facilitar la rotación.",
      },
      {
        heading: "Cuida los alimentos que requieren frío",
        body: "Refrigera o congela los alimentos que así lo indiquen y evita dejarlos a temperatura ambiente más tiempo del recomendado. Si el empaque está dañado o tienes dudas sobre su estado, sigue las indicaciones oficiales de seguridad alimentaria.",
      },
    ],
    image: productImage,
    imageAlt: "Imagen de prueba genérica para los productos de Tiendas VH",
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}