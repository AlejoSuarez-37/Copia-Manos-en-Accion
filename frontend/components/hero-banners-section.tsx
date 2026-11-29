import { HeroBanners } from "@/components/hero-banners";
import { getBanners } from "@/lib/banners";

export async function HeroBannersSection() {
  const banners = await getBanners();
  return <HeroBanners banners={banners} />;
}
