import { readFile, stat } from "node:fs/promises";
import path from "node:path";

export interface MetaCategory {
  id: string;
  title: string;
  label: string;
  subtitle: string;
  icon: string;
}

export interface MetaItem {
  id: string;
  category: string;
  "page-no"?: number;
  pageNo?: number;
  year: string;
  title: string;
  description: string;
  badge: string;
  file: string;
  alt?: string;
}

export interface MetaFile {
  categories: MetaCategory[];
  items: MetaItem[];
}

export interface ProjectSlide {
  pageNo: number;
  mediaUrl: string;
  mediaType: "image" | "video";
  alt: string;
}

export interface DynamicProjectItem {
  id: string;
  category: string;
  categoryLabel: string;
  year: string;
  title: string;
  description: string;
  badge: string;
  slides: ProjectSlide[];
}

export interface DynamicCarouselConfig {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  items: DynamicProjectItem[];
}

export interface WorkPayload {
  version: number;
  carousels: DynamicCarouselConfig[];
}

const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov", ".m4v"]);

export function getContentsRoot(): string {
  return path.join(process.cwd(), "contents");
}

function detectMediaType(filePath: string): "image" | "video" {
  const ext = path.extname(filePath).toLowerCase();
  return VIDEO_EXTENSIONS.has(ext) ? "video" : "image";
}

function toMediaUrl(file: string): string {
  const cleanFile = file.replace(/^\/+/, "");
  return `/api/contents/${cleanFile
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}

export async function loadWorkCarousels(): Promise<WorkPayload> {
  const metaPath = path.join(getContentsRoot(), "meta.json");
  const [raw, fileStat] = await Promise.all([
    readFile(metaPath, "utf-8"),
    stat(metaPath),
  ]);

  const parsed = JSON.parse(raw) as MetaFile;
  const categories = parsed.categories ?? [];
  const rawItems = parsed.items ?? [];

  const carousels: DynamicCarouselConfig[] = categories.map((cat) => {
    const grouped = new Map<
      string,
      { meta: MetaItem; slides: ProjectSlide[] }
    >();

    for (const item of rawItems) {
      if (item.category !== cat.id) continue;

      const pageNo = item["page-no"] ?? item.pageNo ?? 1;
      const slide: ProjectSlide = {
        pageNo,
        mediaUrl: toMediaUrl(item.file),
        mediaType: detectMediaType(item.file),
        alt: item.alt ?? item.title,
      };

      const existing = grouped.get(item.id);
      if (existing) {
        existing.slides.push(slide);
        // Prefer lowest page-no entry for primary title/description/badge
        const currentPrimaryPage =
          existing.meta["page-no"] ?? existing.meta.pageNo ?? 1;
        if (pageNo < currentPrimaryPage) {
          existing.meta = item;
        }
      } else {
        grouped.set(item.id, { meta: item, slides: [slide] });
      }
    }

    const catItems: DynamicProjectItem[] = Array.from(grouped.values()).map(
      ({ meta, slides }) => ({
        id: meta.id,
        category: meta.category,
        categoryLabel: cat.label,
        year: meta.year,
        title: meta.title,
        description: meta.description,
        badge: meta.badge,
        slides: slides.sort((a, b) => a.pageNo - b.pageNo),
      })
    );

    return {
      id: cat.id,
      title: cat.title,
      subtitle: cat.subtitle,
      icon: cat.icon,
      items: catItems,
    };
  });

  return {
    version: Math.floor(fileStat.mtimeMs),
    carousels,
  };
}
