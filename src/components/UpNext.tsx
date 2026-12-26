import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Episode } from "@/lib/types";

import { EpisodeTile } from "./EpisodeTile";
import { WatchedCheck } from "./WatchedCheck";

type UpNextProps = {
  episodes: Episode[];
  tags: Map<number, string>;
  colorsEnabled: boolean;
  onOpen: (order: number) => void;
  onToggleWatched: (order: number) => void;
};

export function UpNext({ episodes, tags, colorsEnabled, onOpen, onToggleWatched }: UpNextProps) {
  if (episodes.length === 0) return null;

  return (
    <section aria-labelledby="coming-up">
      <h2 id="coming-up" className="section-title">
        Up Next
      </h2>
      <ul className="rail">
        {episodes.map((episode) => (
          <li key={episode.order} className="rail-card">
            <Button
              variant="ghost"
              className="rail-open"
              onClick={() => onOpen(episode.order)}
              aria-label={`Show #${episode.order}, ${episode.title}, in the list`}
            >
              <EpisodeTile episode={episode} colorsEnabled={colorsEnabled} />
            </Button>
            <div className="rail-text">
              <div className="rail-copy">
                <span className="rail-title">{episode.title}</span>
                <span className="episode-meta">
                  #{episode.order} · {episode.series}
                </span>
                {tags.has(episode.order) && (
                  <Badge className="crossover-tag">{tags.get(episode.order)}</Badge>
                )}
              </div>
              <WatchedCheck episode={episode} watched={false} onToggle={onToggleWatched} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
