import type { Episode } from "./types";

export type Season = {
  /** Year the TV season starts, as a string for use in form controls. */
  id: string;
  label: string;
  episodes: Episode[];
};

function broadcastYear(airDate: string | null): number | null {
  const date = airDate ? new Date(airDate) : null;
  if (!date || Number.isNaN(date.getTime())) return null;
  // US seasons run from autumn to the following summer.
  return date.getUTCMonth() >= 7 ? date.getUTCFullYear() : date.getUTCFullYear() - 1;
}

/**
 * Maps each episode to a TV season without breaking the watch order. A few
 * episodes are watched ahead of their air date; reading backwards and keeping
 * the earliest year seen leaves those with the episodes around them.
 */
export function seasonIds(episodes: Episode[]): Map<number, string> {
  const ids = new Map<number, string>();
  let year = Infinity;
  for (let index = episodes.length - 1; index >= 0; index -= 1) {
    year = Math.min(year, broadcastYear(episodes[index].airDate) ?? year);
    ids.set(episodes[index].order, String(year));
  }
  return ids;
}

export function groupBySeason(episodes: Episode[], ids: Map<number, string>): Season[] {
  const seasons = new Map<string, Season>();
  for (const episode of episodes) {
    const id = ids.get(episode.order) ?? "";
    let season = seasons.get(id);
    if (!season) {
      const start = Number(id);
      season = { id, label: `${start}–${String(start + 1).slice(-2)}`, episodes: [] };
      seasons.set(id, season);
    }
    season.episodes.push(episode);
  }
  return [...seasons.values()];
}
