"use client";

import { Toggle } from "@/components/ui/toggle";
import {
  getSeriesBadgeStyle,
  SERIES_ICONS,
  SERIES_LABELS,
  type SeriesSlug,
} from "@/lib/series-colors";
import type { ShowMeta } from "@/lib/types";

import { useTheme } from "./ThemeProvider";

type SeriesFilterProps = {
  shows: ShowMeta[];
  activeSlugs: Set<string>;
  onToggle: (slug: string) => void;
  onSelectAll: () => void;
};

export function SeriesFilter({ shows, activeSlugs, onToggle, onSelectAll }: SeriesFilterProps) {
  const { darkMode } = useTheme();
  const allSelected = shows.length > 0 && shows.every((show) => activeSlugs.has(show.slug));

  return (
    <div className="show-chips" role="group" aria-label="Shows in the list">
      <Toggle
        variant="outline"
        className="show-chip show-chip-all"
        pressed={allSelected}
        // Only turns shows on; it switches off by itself when a show is deselected.
        onPressedChange={() => {
          if (!allSelected) onSelectAll();
        }}
        aria-disabled={allSelected}
      >
        All
      </Toggle>
      {shows.map((show) => {
        const slug = show.slug as SeriesSlug;
        const active = activeSlugs.has(slug);
        const badge = getSeriesBadgeStyle(slug, darkMode);
        const label = SERIES_LABELS[slug] ?? show.name;
        const icon = SERIES_ICONS[slug];

        return (
          <Toggle
            key={slug}
            variant="outline"
            className="show-chip"
            pressed={active}
            onPressedChange={() => onToggle(slug)}
            aria-label={label}
            style={
              active
                ? { backgroundColor: badge.bg, borderColor: badge.border, color: badge.text }
                : undefined
            }
          >
            {icon &&
              (badge.logoOnly ? (
                // Drawn in the chip's text colour: the logo's own yellow vanishes on light chips.
                <span
                  className="show-chip-wordmark"
                  style={{ maskImage: `url(${icon})` }}
                  aria-hidden
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={icon} alt="" className="show-chip-logo" />
              ))}
            {!badge.logoOnly && label}
          </Toggle>
        );
      })}
    </div>
  );
}
