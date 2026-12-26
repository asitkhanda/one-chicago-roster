import type { CSSProperties } from "react";

import { SERIES_ICONS, type SeriesSlug } from "@/lib/series-colors";
import type { Episode } from "@/lib/types";

type EpisodeTileProps = {
  episode: Episode;
  colorsEnabled: boolean;
};

/** Stands in for an episode still: the show's colour and logo with the episode code. */
export function EpisodeTile({ episode, colorsEnabled }: EpisodeTileProps) {
  const slug = episode.seriesSlug as SeriesSlug;
  const icon = SERIES_ICONS[slug];

  return (
    <span
      className="tile"
      data-show={colorsEnabled ? slug : undefined}
      // Moves the light a little per episode, so neighbouring tiles are not identical.
      style={{ "--light": `${20 + ((episode.order * 37) % 60)}%` } as CSSProperties}
      aria-hidden="true"
    >
      {icon && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon} alt="" className="tile-logo" />
      )}
      <span className="tile-code">{episode.episodeCode}</span>
    </span>
  );
}
