import { api } from "@/lib/api";

export interface Banner {
  id: string;
  position: number;
  imageUrl: string;
}

const isBanner = (value: unknown): value is Banner => {
  if (typeof value !== "object" || value === null) return false;
  const banner = value as Record<string, unknown>;
  return (
    typeof banner.id === "string" &&
    typeof banner.position === "number" &&
    typeof banner.imageUrl === "string"
  );
};

export async function getBanners(): Promise<Banner[]> {
  try {
    const data = await api<unknown>("/banners");
    if (!Array.isArray(data)) return [];
    return data
      .filter(isBanner)
      .sort((a, b) => a.position - b.position);
  } catch (error) {
    console.error("No se pudieron cargar los banners:", error);
    return [];
  }
}
