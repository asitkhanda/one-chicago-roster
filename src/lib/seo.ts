import type { EpisodeDataset } from "./types";

import { getSiteUrl } from "./site-url";

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "One Chicago Roster",
    url: siteUrl,
    description:
      "The definitive in-universe watch order for Chicago Fire, P.D., Med, Justice, and crossover episodes.",
    inLanguage: "en-US",
  };
}

export function buildWebApplicationJsonLd(dataset: EpisodeDataset) {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "One Chicago Roster",
    url: siteUrl,
    applicationCategory: "EntertainmentApplication",
    operatingSystem: "Any",
    description:
      "Browse and track 800+ One Chicago episodes in community-curated in-universe chronological order.",
    dateModified: dataset.syncedAt,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Organization",
      name: dataset.sourceAttribution,
      url: "https://petitcartonvert.tumblr.com/post/158289265736/chicago-franchise-episodes-timeline",
    },
  };
}

export function buildItemListJsonLd(dataset: EpisodeDataset) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "One Chicago in-universe watch order",
    description:
      "Chronological episode order for Chicago Fire, Chicago P.D., Chicago Med, Chicago Justice, and crossover episodes.",
    numberOfItems: dataset.episodeCount,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
  };
}

export function buildAboutPageJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About One Chicago Roster",
    url: `${siteUrl}/about`,
    description:
      "Unofficial fan-built companion for binge-watching the One Chicago universe in in-universe order.",
    isPartOf: {
      "@type": "WebSite",
      name: "One Chicago Roster",
      url: siteUrl,
    },
  };
}
