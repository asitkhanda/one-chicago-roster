import type { Metadata } from "next";

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "One Chicago Roster watch order",
  type: "image/jpeg",
};

export const GUIDES = {
  fire: {
    path: "/chicago-fire-watch-order",
    label: "Chicago Fire watch order",
    title: "Chicago Fire Watch Order: Every Episode in Order",
    description:
      "Every Chicago Fire episode in in-universe order, with air dates and crossover and two-part episodes marked.",
  },
  pd: {
    path: "/chicago-pd-watch-order",
    label: "Chicago P.D. watch order",
    title: "Chicago P.D. Watch Order: Every Episode in Order",
    description:
      "Every Chicago P.D. episode in in-universe order, with air dates and crossover and two-part episodes marked.",
  },
  med: {
    path: "/chicago-med-watch-order",
    label: "Chicago Med watch order",
    title: "Chicago Med Watch Order: Every Episode in Order",
    description:
      "Every Chicago Med episode in in-universe order, with air dates and crossover and two-part episodes marked.",
  },
  crossovers: {
    path: "/crossover-episodes",
    label: "Crossover episodes in order",
    title: "One Chicago Crossover Episodes in Order",
    description:
      "One Chicago crossover events in watch order, showing which Chicago Fire, P.D. and Med episode comes first.",
  },
} as const;

export type GuideKey = keyof typeof GUIDES;

export function guideMetadata(key: GuideKey): Metadata {
  const { path, title, description } = GUIDES[key];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
