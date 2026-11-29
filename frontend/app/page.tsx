import { Suspense } from "react";
import { HeroBannersSkeleton } from "@/components/hero-banners";
import { HeroBannersSection } from "@/components/hero-banners-section";
import { NewsPreview } from "@/components/news-preview";
import { SiteHeader } from "@/components/site-header";
import { latestNews } from "@/lib/landing-data";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col pt-2">
        <Suspense fallback={<HeroBannersSkeleton />}>
          <HeroBannersSection />
        </Suspense>
        <hr className="mt-12 border-0 border-t-2 border-dotted border-primary/40" />
        <NewsPreview news={latestNews} />
      </main>
    </>
  );
}
