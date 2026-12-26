import type { ReactNode } from "react";

import { GuideLinks } from "@/components/GuideLinks";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatAirDate, loadDataset } from "@/lib/episodes";
import type { Episode } from "@/lib/types";

type GuidePageProps = {
  heading: string;
  intro: string;
  children: ReactNode;
};

export function GuidePage({ heading, intro, children }: GuidePageProps) {
  const dataset = loadDataset();

  return (
    <>
      <Hero compact>
        <h1 className="hero-title">{heading}</h1>
        <p className="hero-lead">{intro}</p>
      </Hero>
      <main className="page-shell about-page">
        <GuideLinks />
        {children}
        <SiteFooter syncedAt={dataset.syncedAt} />
      </main>
    </>
  );
}

export function GuideTable({ episodes, showSeries }: { episodes: Episode[]; showSeries?: boolean }) {
  return (
    <Card className="guide-table-wrap gap-0 py-0 shadow-none">
      <Table className="guide-table">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Overall #</TableHead>
            {showSeries && <TableHead scope="col">Series</TableHead>}
            <TableHead scope="col">Episode</TableHead>
            <TableHead scope="col">Title</TableHead>
            <TableHead scope="col">Air date</TableHead>
            {!showSeries && <TableHead scope="col">Crossover or part</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {episodes.map((episode) => (
            <TableRow key={episode.order}>
              <TableCell>{episode.order}</TableCell>
              {showSeries && <TableCell>{episode.series}</TableCell>}
              <TableCell>{episode.episodeCode}</TableCell>
              <TableCell>{episode.title}</TableCell>
              <TableCell>{formatAirDate(episode.airDate)}</TableCell>
              {!showSeries && <TableCell>{episode.crossover ?? ""}</TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
