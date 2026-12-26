import { Checkbox } from "@/components/ui/checkbox";
import type { Episode } from "@/lib/types";

type WatchedCheckProps = {
  episode: Episode;
  watched: boolean;
  onToggle: (order: number) => void;
};

export function WatchedCheck({ episode, watched, onToggle }: WatchedCheckProps) {
  return (
    <Checkbox
      className="watched-check"
      checked={watched}
      onCheckedChange={() => onToggle(episode.order)}
      aria-label={`Watched: ${episode.title}`}
    />
  );
}
