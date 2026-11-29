import { HeroBanners } from "@/components/hero-banners";
import { NewsPreview } from "@/components/news-preview";
import { SiteHeader } from "@/components/site-header";
import { bannerSlides, latestNews } from "@/lib/landing-data";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col pt-2">
        <HeroBanners slides={bannerSlides} />
        <hr className="mt-12 border-0 border-t-2 border-dotted border-primary/40" />
        <NewsPreview news={latestNews} />
      </main>
    </>
  );
}
