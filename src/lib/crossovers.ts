import type { Episode } from "./types";

/**
 * Group episodes marked "Crossover 1/3", "Part 2/2" and so on into events,
 * keeping only the events that are crossovers or span more than one show.
 */
export function crossoverEvents(episodes: Episode[]): Episode[][] {
  const events: Episode[][] = [];
  const open = new Map<string, Episode[]>();

  for (const episode of episodes) {
    const match = episode.crossover?.match(/^(\D*?)\s*(\d+)\s*\/\s*(\d+)$/);
    if (!match) continue;

    const [, kind, part, total] = match;
    const key = `${kind.toLowerCase()}/${total}`;
    let event = open.get(key);
    if (!event || part === "1") {
      event = [];
      open.set(key, event);
      events.push(event);
    }
    event.push(episode);
  }

  return events.filter(
    (event) =>
      event.length > 1 &&
      (new Set(event.map((episode) => episode.seriesSlug)).size > 1 ||
        /crossover/i.test(event[0].crossover ?? "")),
  );
}
