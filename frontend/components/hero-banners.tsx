"use client";

import Image from "next/image";
import { useState } from "react";
import { DonateButton } from "@/components/donate-button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  SparkleIcon,
} from "@/components/icons";
import type { BannerSlide } from "@/lib/landing-data";

const pad = (value: number) => String(value).padStart(2, "0");

export function HeroBanners({ slides }: { slides: BannerSlide[] }) {
  const [active, setActive] = useState(0);
  const total = slides.length;
  const current = slides[active];
  const upcoming = [1, 2]
    .map((offset) => (active + offset) % total)
    .filter((index) => index !== active);

  const go = (index: number) => setActive((index + total) % total);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Banners destacados"
      className="mx-auto grid w-full max-w-6xl gap-4 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.36fr)] lg:gap-0"
    >
      <div className="flex flex-col justify-between gap-10 rounded-3xl bg-muted p-8 lg:rounded-r-none lg:p-10">
        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
            <SparkleIcon className="size-3.5" />
            Infancias con oportunidades
          </p>
          <h1 className="text-balance font-serif text-5xl leading-[1.05] text-foreground lg:text-[56px]">
            Para crecer, hace falta una ronda.
          </h1>
          <p className="max-w-md text-pretty text-base leading-relaxed text-foreground/85">
            Acompañamos a niñas y niños con espacios para aprender, jugar y
            compartir. Tu ayuda hace lugar a nuevas oportunidades.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <DonateButton />
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-primary px-7 text-[15px] font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              Sumarme
              <ArrowUpRightIcon className="size-4 text-[#9b2c3f]" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tabular-nums text-foreground">
              {pad(active + 1)}/{pad(total)}
            </span>
            <div className="flex items-center gap-1.5">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => go(index)}
                  aria-label={`Ir al banner ${index + 1}`}
                  aria-current={index === active}
                  className={`h-1.5 rounded-full transition-all ${
                    index === active ? "w-5 bg-primary" : "w-1.5 bg-primary/25"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Banner anterior"
              className="inline-flex size-10 items-center justify-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary/5"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Banner siguiente"
              className="inline-flex size-10 items-center justify-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary/5"
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <figure className="flex flex-col" aria-live="polite">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-[390px] lg:rounded-none">
          <Image
            key={current.id}
            src={current.imageUrl}
            alt={current.alt}
            fill
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center justify-between gap-4 px-4 pt-4 lg:px-4">
          <span className="text-sm font-semibold text-foreground">{current.title}</span>
          <span className="text-xs text-muted-foreground">{current.tag}</span>
        </figcaption>
      </figure>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:content-start lg:gap-3 lg:pl-2">
        {upcoming.map((index) => {
          const slide = slides[index];
          return (
            <li key={slide.id}>
              <button
                type="button"
                onClick={() => go(index)}
                className="group flex w-full flex-col gap-2 text-left"
                aria-label={`Ver banner ${index + 1}: ${slide.title}`}
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl lg:aspect-auto lg:h-[180px]">
                  <Image
                    src={slide.imageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 160px, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex items-baseline gap-2 text-xs">
                  <span className="tabular-nums text-muted-foreground">{pad(index + 1)}</span>
                  <span className="font-semibold text-foreground">{slide.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
