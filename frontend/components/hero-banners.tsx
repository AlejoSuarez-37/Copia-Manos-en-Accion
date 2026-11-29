"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { DonateButton } from "@/components/donate-button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  SparkleIcon,
} from "@/components/icons";
import type { Banner } from "@/lib/banners";

const pad = (value: number) => String(value).padStart(2, "0");

const gridClass =
  "mx-auto grid w-full max-w-6xl gap-4 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.36fr)] lg:gap-0";

function HeroCopy({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-10 rounded-3xl bg-muted p-8 lg:min-h-[450px] lg:rounded-r-none lg:p-10">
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
            <ArrowUpRightIcon className="size-4" />
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

export function HeroBanners({ banners }: { banners: Banner[] }) {
  const [active, setActive] = useState(0);
  const total = banners.length;

  if (total === 0) {
    return (
      <section aria-label="Presentación" className={gridClass}>
        <HeroCopy />
        <div
          aria-hidden="true"
          className="hidden rounded-3xl bg-secondary lg:col-span-2 lg:block lg:rounded-l-none"
        />
      </section>
    );
  }

  const safeActive = active % total;
  const current = banners[safeActive];
  const upcoming = [1, 2]
    .map((offset) => (safeActive + offset) % total)
    .filter((index, i, list) => index !== safeActive && list.indexOf(index) === i);

  const go = (index: number) => setActive((index + total) % total);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Banners destacados"
      className={gridClass}
    >
      <HeroCopy>
        {total > 1 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold tabular-nums text-foreground">
                {pad(safeActive + 1)}/{pad(total)}
              </span>
              <div className="flex items-center gap-1.5">
                {banners.map((banner, index) => (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => go(index)}
                    aria-label={`Ir al banner ${index + 1}`}
                    aria-current={index === safeActive}
                    className={`h-1.5 rounded-full transition-all ${
                      index === safeActive ? "w-5 bg-primary" : "w-1.5 bg-primary/25"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(safeActive - 1)}
                aria-label="Banner anterior"
                className="inline-flex size-10 items-center justify-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary/5"
              >
                <ArrowLeftIcon className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(safeActive + 1)}
                aria-label="Banner siguiente"
                className="inline-flex size-10 items-center justify-center rounded-full border border-primary/60 text-primary transition-colors hover:bg-primary/5"
              >
                <ArrowRightIcon className="size-4" />
              </button>
            </div>
          </div>
        )}
      </HeroCopy>

      <div
        aria-live="polite"
        className={`relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full ${
          upcoming.length > 0 ? "lg:rounded-none" : "lg:col-span-2 lg:rounded-l-none"
        }`}
      >
        <Image
          key={current.id}
          src={current.imageUrl}
          alt={`Banner ${safeActive + 1} de ${total} de Manos en Acción`}
          fill
          priority
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover"
        />
      </div>

      {upcoming.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-3 lg:pl-2">
          {upcoming.map((index) => (
            <li key={banners[index].id} className="flex">
              <button
                type="button"
                onClick={() => go(index)}
                className="group flex w-full flex-col gap-2 text-left"
                aria-label={`Ver banner ${index + 1}`}
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl lg:aspect-auto lg:flex-1">
                  <Image
                    src={banners[index].imageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 160px, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {pad(index + 1)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function HeroBannersSkeleton() {
  return (
    <section aria-label="Cargando banners" aria-busy="true" className={gridClass}>
      <HeroCopy />
      <div className="aspect-[4/3] animate-pulse rounded-3xl bg-secondary lg:aspect-auto lg:h-full lg:rounded-none" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-3 lg:pl-2">
        <div className="aspect-[4/3] animate-pulse rounded-xl bg-secondary lg:aspect-auto" />
        <div className="aspect-[4/3] animate-pulse rounded-xl bg-secondary lg:aspect-auto" />
      </div>
    </section>
  );
}
