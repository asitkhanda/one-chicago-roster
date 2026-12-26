import { Check } from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatAirDate } from "@/lib/episodes";
import type { Episode } from "@/lib/types";

import { ColorToggle } from "./ColorToggle";
import { Hero } from "./Hero";

type SiteHeaderProps = {
  heading?: string;
  /** First unwatched episode among the shows that are on. */
  next?: Episode;
  nextTag?: string;
  hasShows: boolean;
  watchedCount: number;
  totalCount: number;
  /** Episode just marked watched from here, so it can be undone. */
  lastMarked: Episode | null;
  onMarkWatched: (episode: Episode) => void;
  onUndo: () => void;
  onFind: (order: number) => void;
};

export function SiteHeader({
  heading = "The One Chicago watch order for Chicago Fire, P.D., Med and crossovers",
  next,
  nextTag,
  hasShows,
  watchedCount,
  totalCount,
  lastMarked,
  onMarkWatched,
  onUndo,
  onFind,
}: SiteHeaderProps) {
  const percent = totalCount > 0 ? (watchedCount / totalCount) * 100 : 0;

  return (
    <Hero tools={<ColorToggle />}>
      <h1 className="hero-heading">{heading}</h1>

      {next ? (
        <>
          <p className="hero-title">
            <span className="hero-kicker">
              {watchedCount > 0 ? "Watch now" : "Start here"} · #{next.order}
            </span>
            {next.title}
          </p>
          <p className="hero-meta">
            {next.series} · {next.episodeCode} · {formatAirDate(next.airDate)}
            {nextTag && <Badge className="crossover-tag">{nextTag}</Badge>}
          </p>
          <div className="hero-actions">
            <Button className="hero-primary" onClick={() => onMarkWatched(next)}>
              <Check weight="bold" aria-hidden />
              Mark watched
            </Button>
            <Button className="hero-secondary" onClick={() => onFind(next.order)}>
              Show in list
            </Button>
          </div>
        </>
      ) : (
        <p className="hero-title">
          {hasShows ? "You’re all caught up" : "Pick a show to get started"}
        </p>
      )}

      <div className="hero-progress">
        <Progress
          className="hero-track h-1"
          value={watchedCount > 0 ? Math.max(percent, 0.5) : 0}
          aria-label={`${watchedCount} of ${totalCount} episodes watched`}
        />
        <p aria-live="polite">
          {lastMarked ? (
            <>
              Marked “{lastMarked.title}” watched.{" "}
              <Button variant="link" className="hero-undo" onClick={onUndo}>
                Undo
              </Button>
            </>
          ) : (
            `${watchedCount} of ${totalCount} watched`
          )}
        </p>
      </div>
    </Hero>
  );
}
