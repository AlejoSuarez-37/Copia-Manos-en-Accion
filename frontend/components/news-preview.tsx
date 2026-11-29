import Image from "next/image";
import { ArrowRightIcon, SparkleIcon } from "@/components/icons";
import type { NewsPreview as NewsItem } from "@/lib/landing-data";

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Argentina/Buenos_Aires",
});

export function NewsPreview({ news }: { news: NewsItem[] }) {
  return (
    <section aria-labelledby="news-heading" className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
        <SparkleIcon className="size-3.5" />
        El día a día de Ronda
      </p>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="news-heading"
          className="text-balance font-serif text-4xl leading-tight text-foreground lg:text-[40px]"
        >
          Pequeñas historias. Grandes encuentros.
        </h2>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand"
        >
          Ver todas las noticias
          <ArrowRightIcon className="size-4" />
        </button>
      </div>

      <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
        {news.map((item) => (
          <li key={item.id}>
            <article className="flex flex-col">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src={item.imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground">
                  {item.category}
                </span>
              </div>
              <time
                dateTime={item.publishedAt}
                className="mt-5 text-xs text-muted-foreground"
              >
                {dateFormatter.format(new Date(item.publishedAt))}
              </time>
              <h3 className="mt-3 text-pretty font-serif text-2xl leading-snug text-foreground">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {item.subtitle}
                </p>
              )}
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
