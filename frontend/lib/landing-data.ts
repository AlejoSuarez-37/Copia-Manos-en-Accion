export type NewsCategory =
  | "Institucional"
  | "Actividades"
  | "Voluntariado"
  | "Proyectos"
  | "General";

export interface NewsPreview {
  id: string;
  title: string;
  subtitle: string | null;
  publishedAt: string;
  category: NewsCategory;
  imageUrl: string;
}

export const latestNews: NewsPreview[] = [
  {
    id: "news-1",
    title: "Los sábados tienen nuevos colores",
    subtitle:
      "Un rincón para pintar, crear y compartir: así arrancó el nuevo taller de arte de los sábados en Ronda.",
    publishedAt: "2026-10-18T12:00:00.000Z",
    category: "Actividades",
    imageUrl: "/images/noticia-sabados.png",
  },
  {
    id: "news-2",
    title: "Una biblioteca que hacemos entre todos",
    subtitle:
      "Familias y voluntarios se sumaron para ordenar, clasificar y abrir las puertas de nuestra biblioteca comunitaria.",
    publishedAt: "2026-10-12T12:00:00.000Z",
    category: "Voluntariado",
    imageUrl: "/images/noticia-biblioteca.png",
  },
  {
    id: "news-3",
    title: "Una mochila llena de posibilidades",
    subtitle:
      "Con tu donación armamos kits escolares para que cada chico empiece el año con todo lo que necesita.",
    publishedAt: "2026-10-05T12:00:00.000Z",
    category: "Proyectos",
    imageUrl: "/images/noticia-mochila.png",
  },
];
