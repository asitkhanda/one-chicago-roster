"use client";

import { useEffect, useRef } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";

import { Input } from "@/components/ui/input";
import type { ShowMeta } from "@/lib/types";

import { SeriesFilter } from "./SeriesFilter";

type ToolbarProps = {
  shows: ShowMeta[];
  activeSlugs: Set<string>;
  search: string;
  /** Set when the search box holds an episode number. */
  jumpNumber: number | null;
  message: string;
  onSearchChange: (value: string) => void;
  onToggleSlug: (slug: string) => void;
  onSelectAll: () => void;
  onJump: (order: number) => void;
};

export function Toolbar({
  shows,
  activeSlugs,
  search,
  jumpNumber,
  message,
  onSearchChange,
  onToggleSlug,
  onSelectAll,
  onJump,
}: ToolbarProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const hint = message || (jumpNumber != null ? `Press Enter to go to #${jumpNumber}` : "");

  return (
    <div className="controls" role="region" aria-label="Episode controls">
      <SeriesFilter
        shows={shows}
        activeSlugs={activeSlugs}
        onToggle={onToggleSlug}
        onSelectAll={onSelectAll}
      />
      <form
        className="controls-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (jumpNumber != null) onJump(jumpNumber);
        }}
      >
        <MagnifyingGlass className="controls-search-icon" aria-hidden />
        <Input
          ref={searchRef}
          type="search"
          enterKeyHint="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Title or number"
          aria-label="Search by title, episode code or episode number"
          className="h-10 rounded-full pl-9"
        />
        <p className="controls-hint" aria-live="polite">
          {hint}
        </p>
      </form>
    </div>
  );
}
