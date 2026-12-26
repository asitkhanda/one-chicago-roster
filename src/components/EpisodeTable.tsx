"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowUp, SortAscending, SortDescending } from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { crossoverEvents } from "@/lib/crossovers";
import { filterEpisodes, formatAirDate } from "@/lib/episodes";
import { DEFAULT_PROGRESS, loadProgress, saveProgress, toggleWatched } from "@/lib/progress";
import { groupBySeason, seasonIds } from "@/lib/seasons";
import type { Episode, EpisodeDataset, ProgressState } from "@/lib/types";

import { EpisodeTile } from "./EpisodeTile";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { useTheme } from "./ThemeProvider";
import { Toolbar } from "./Toolbar";
import { UpNext } from "./UpNext";
import { WatchedCheck } from "./WatchedCheck";

type EpisodeTableProps = {
  dataset: EpisodeDataset;
  /** Show to preselect; all shows are selected when omitted. */
  initialSlug?: string;
  heading?: string;
  children?: ReactNode;
};

const RAIL_LENGTH = 8;
/** Pixels scrolled into the list before "Back to top" appears. */
const BACK_TO_TOP_AFTER = 400;

export function EpisodeTable({ dataset, initialSlug, heading, children }: EpisodeTableProps) {
  const { colorsEnabled, newestFirst, toggleNewestFirst } = useTheme();
  const [search, setSearch] = useState("");
  const [activeSlugs, setActiveSlugs] = useState<Set<string>>(
    () => new Set(initialSlug ? [initialSlug] : dataset.shows.map((show) => show.slug)),
  );
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  const [selectedOrder, setSelectedOrder] = useState<number | null>(null);
  // Bumped to bring the list back to the next episode to watch.
  const [followCount, setFollowCount] = useState(0);
  const [jumpTarget, setJumpTarget] = useState<{ order: number } | null>(null);
  const [message, setMessage] = useState("");
  const [lastMarked, setLastMarked] = useState<Episode | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const justSorted = useRef(false);
  const [pastTop, setPastTop] = useState(false);

  // Saved progress only exists in the browser, so read it after hydration.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of browser storage
    setProgress(loadProgress());
    setFollowCount((count) => count + 1);
  }, []);

  const crossoverTags = useMemo(() => {
    const tags = new Map<number, string>();
    for (const event of crossoverEvents(dataset.episodes)) {
      event.forEach((episode, index) => {
        tags.set(episode.order, `Crossover ${index + 1} of ${event.length}`);
      });
    }
    return tags;
  }, [dataset.episodes]);

  const seasonOf = useMemo(() => seasonIds(dataset.episodes), [dataset.episodes]);
  const watched = useMemo(() => new Set(progress.watchedOrders), [progress]);

  const inShows = useMemo(
    () => dataset.episodes.filter((episode) => activeSlugs.has(episode.seriesSlug)),
    [dataset.episodes, activeSlugs],
  );

  const upNext = inShows
    .filter((episode) => !watched.has(episode.order))
    .slice(0, RAIL_LENGTH + 1);
  const next = upNext[0];

  // A bare number means "take me to that episode", so it does not search.
  const numberMatch = search.trim().match(/^#?(\d+)$/);
  const jumpNumber = numberMatch ? Number(numberMatch[1]) : null;
  const query = jumpNumber == null ? search.trim() : "";
  const seasons = useMemo(
    () =>
      groupBySeason(
        filterEpisodes(dataset.episodes, { search: query, activeSlugs, newestFirst }),
        seasonOf,
      ),
    [dataset.episodes, query, activeSlugs, newestFirst, seasonOf],
  );
  const listedCount = seasons.reduce((sum, season) => sum + season.episodes.length, 0);

  // Stable, so ticking one episode does not redraw every row.
  const updateWatched = useCallback((order: number) => {
    const updated = toggleWatched(loadProgress(), order);
    saveProgress(updated);
    setProgress(updated);
  }, []);

  const jumpTo = (order: number) => {
    const episode = dataset.episodes.find((item) => item.order === order);
    if (!episode) {
      setMessage(`There is no episode #${order}`);
    } else if (!activeSlugs.has(episode.seriesSlug)) {
      setMessage(`#${order} is ${episode.series}, which is switched off`);
    } else {
      setSearch("");
      setMessage("");
      // A new object each time, so jumping to the same episode twice still scrolls.
      setSelectedOrder(order);
      setJumpTarget({ order });
    }
  };

  const selectEpisode = useCallback((order: number) => {
    setSelectedOrder((current) => (current === order ? null : order));
  }, []);

  // Where the list opens, in either order: the selected episode, else the next one to watch
  // once something has been watched, else the top.
  const selected = inShows.find((episode) => episode.order === selectedOrder);
  const startOrder = useRef<number | undefined>(undefined);
  useEffect(() => {
    startOrder.current = selected?.order ?? (watched.size > 0 ? next?.order : undefined);
  });

  useEffect(() => {
    const list = listRef.current;
    const sorted = justSorted.current;
    justSorted.current = false;
    if (!list) return;
    const row = query ? null : document.getElementById(`episode-${startOrder.current}`);
    if (scrollsInside(list)) {
      list.scrollTop = row ? rowOffset(list, row) : 0;
      return;
    }
    // On phones the list is part of the page, so only move it when asked to.
    if (sorted && row) row.scrollIntoView({ block: "center" });
    // Results are short, so searching from far down the page would leave them off screen.
    const title = document.getElementById("watch-order-title");
    if (query && title && title.getBoundingClientRect().top < 0) title.scrollIntoView();
  }, [followCount, activeSlugs, newestFirst, query]);

  useEffect(() => {
    const list = listRef.current;
    const row = jumpTarget && document.getElementById(`episode-${jumpTarget.order}`);
    if (!list || !row) return;
    if (scrollsInside(list)) {
      list.scrollTop = rowOffset(list, row);
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById("watch-order")
        ?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    } else {
      row.scrollIntoView({ block: "center" });
    }
    row.focus({ preventScroll: true });
  }, [jumpTarget]);

  // Offer a way back once the start of the list is well above view.
  const hasList = listedCount > 0;
  useEffect(() => {
    const list = listRef.current;
    if (!hasList || !list) return;
    const check = () => {
      const scrolled = scrollsInside(list) ? list.scrollTop : -list.getBoundingClientRect().top;
      setPastTop(scrolled > BACK_TO_TOP_AFTER);
    };
    // Scrolls inside the list do not bubble, so listen while they pass through the window.
    window.addEventListener("scroll", check, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", check, { capture: true });
  }, [hasList]);

  const backToTop = () => {
    const list = listRef.current;
    if (!list) return;
    if (scrollsInside(list)) list.scrollTop = 0;
    else document.getElementById("watch-order-title")?.scrollIntoView();
    // The button disappears, so hand keyboard focus to the first episode.
    list.querySelector<HTMLElement>(".episode-select")?.focus({ preventScroll: true });
  };

  const changeShows = (slugs: Set<string>) => {
    setActiveSlugs(slugs);
    setMessage("");
  };

  return (
    <>
      <SiteHeader
        heading={heading}
        next={next}
        nextTag={next && crossoverTags.get(next.order)}
        hasShows={activeSlugs.size > 0}
        watchedCount={watched.size}
        totalCount={dataset.episodeCount}
        lastMarked={lastMarked}
        onMarkWatched={(episode) => {
          updateWatched(episode.order);
          setSelectedOrder(null);
          setFollowCount((count) => count + 1);
          setLastMarked(episode);
        }}
        onUndo={() => {
          if (lastMarked && watched.has(lastMarked.order)) updateWatched(lastMarked.order);
          setSelectedOrder(null);
          setFollowCount((count) => count + 1);
          setLastMarked(null);
        }}
        onFind={jumpTo}
      />

      <main className="page-shell roster">
        <UpNext
          episodes={upNext.slice(1)}
          tags={crossoverTags}
          colorsEnabled={colorsEnabled}
          onOpen={jumpTo}
          onToggleWatched={updateWatched}
        />

        <section id="watch-order" className="watch-order" aria-labelledby="watch-order-title">
          <Toolbar
            shows={dataset.shows}
            activeSlugs={activeSlugs}
            search={search}
            jumpNumber={jumpNumber}
            message={message}
            onSearchChange={(value) => {
              setSearch(value);
              setMessage("");
            }}
            onToggleSlug={(slug) => {
              const slugs = new Set(activeSlugs);
              if (!slugs.delete(slug)) slugs.add(slug);
              changeShows(slugs);
            }}
            onSelectAll={() => changeShows(new Set(dataset.shows.map((show) => show.slug)))}
            onJump={jumpTo}
          />

          <div className="list-heading">
            <h2 id="watch-order-title" className="section-title">
              {query ? "Results" : "Watch order"}
            </h2>
            {query && (
              <span className="episode-meta" aria-live="polite">
                {listedCount === 1 ? "1 episode" : `${listedCount} episodes`}
              </span>
            )}
            <Button
              variant="outline"
              className="list-sort"
              onClick={() => {
                justSorted.current = true;
                toggleNewestFirst();
              }}
              title={newestFirst ? "Switch to oldest first" : "Switch to newest first"}
            >
              {newestFirst ? <SortDescending aria-hidden /> : <SortAscending aria-hidden />}
              {newestFirst ? "Newest first" : "Oldest first"}
            </Button>
          </div>

          {hasList ? (
            <div className="episode-list" ref={listRef}>
              {seasons.map((season) => (
                <section key={season.id} aria-labelledby={`season-${season.id}`}>
                  <h3 id={`season-${season.id}`} className="season-heading">
                    {season.label}
                    {!query && (
                      <span className="episode-meta">
                        {season.episodes.filter((episode) => watched.has(episode.order)).length} of{" "}
                        {season.episodes.length} watched
                      </span>
                    )}
                  </h3>
                  <ol className="episodes">
                    {season.episodes.map((episode) => (
                      <EpisodeRow
                        key={episode.order}
                        episode={episode}
                        tag={crossoverTags.get(episode.order)}
                        colorsEnabled={colorsEnabled}
                        watched={watched.has(episode.order)}
                        next={next?.order === episode.order}
                        selected={selectedOrder === episode.order}
                        onSelect={selectEpisode}
                        onToggleWatched={updateWatched}
                      />
                    ))}
                  </ol>
                </section>
              ))}
              {pastTop && (
                <div className="back-to-top">
                  <Button onClick={backToTop}>
                    <ArrowUp aria-hidden />
                    Back to top
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <p className="empty-state">
              {activeSlugs.size === 0
                ? "No shows are on. Choose one above to see its episodes."
                : "No episodes match that search."}
            </p>
          )}
        </section>

        {children}

        <SiteFooter syncedAt={dataset.syncedAt} />
      </main>
    </>
  );
}

/** The list has its own scrollbar on larger screens and flows with the page on phones. */
function scrollsInside(list: HTMLElement) {
  return getComputedStyle(list).overflowY === "auto";
}

/** Scroll position that puts a row just under the season heading, with one row above it. */
function rowOffset(list: HTMLElement, row: HTMLElement) {
  const top = row.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
  return top - row.offsetHeight - 48;
}

type EpisodeRowProps = {
  episode: Episode;
  tag?: string;
  colorsEnabled: boolean;
  watched: boolean;
  next: boolean;
  selected: boolean;
  onSelect: (order: number) => void;
  onToggleWatched: (order: number) => void;
};

const EpisodeRow = memo(function EpisodeRow({
  episode,
  tag,
  colorsEnabled,
  watched,
  next,
  selected,
  onSelect,
  onToggleWatched,
}: EpisodeRowProps) {
  return (
    <li
      id={`episode-${episode.order}`}
      tabIndex={-1}
      className={`episode${watched ? " is-watched" : ""}${next ? " is-next" : ""}${selected ? " is-selected" : ""}`}
    >
      <span className={`episode-order${episode.inUniverseVerified ? " verified" : ""}`}>
        {episode.order}
      </span>
      <EpisodeTile episode={episode} colorsEnabled={colorsEnabled} />
      <div className="episode-main">
        <span className="episode-title">
          <Button
            variant="ghost"
            className="episode-select"
            aria-pressed={selected}
            onClick={() => onSelect(episode.order)}
          >
            {episode.title}
          </Button>
          {next && <Badge className="next-tag">Up next</Badge>}
          {tag && <Badge className="crossover-tag">{tag}</Badge>}
        </span>
        <span className="episode-meta">
          {episode.series} <span className="episode-date">· {formatAirDate(episode.airDate)}</span>
        </span>
      </div>
      <WatchedCheck episode={episode} watched={watched} onToggle={onToggleWatched} />
    </li>
  );
});
