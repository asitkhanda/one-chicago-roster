import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { StructuredData } from "@/components/StructuredData";
import { loadDataset } from "@/lib/episodes";
import { GUIDES, OG_IMAGE } from "@/lib/guides";
import { SERIES_ICONS, SERIES_LABELS, type SeriesSlug } from "@/lib/series-colors";
import { buildAboutPageJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how One Chicago Roster works, where episode order data comes from, and how to contribute timeline corrections to the community spreadsheet.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About One Chicago Roster",
    description:
      "Unofficial fan-built companion for binge-watching the One Chicago universe in in-universe order.",
    url: `${getSiteUrl()}/about`,
    images: [OG_IMAGE],
  },
};

const TIMELINE_URL =
  "https://petitcartonvert.tumblr.com/post/158289265736/chicago-franchise-episodes-timeline";

/** Shows with their own watch-order page. */
const SHOW_PAGES: Partial<Record<SeriesSlug, string>> = {
  fire: GUIDES.fire.path,
  pd: GUIDES.pd.path,
  med: GUIDES.med.path,
};

export default function AboutPage() {
  const dataset = loadDataset();
  const shows = [...dataset.shows].sort((a, b) => b.count - a.count);

  return (
    <>
      <StructuredData data={buildAboutPageJsonLd()} />
      <Hero compact onAbout>
        <h1 className="hero-title">About One Chicago Roster</h1>
        <p className="hero-lead">
          {dataset.episodeCount} episodes from {shows.length} shows in one list, so every crossover
          lands where it belongs in the story.
        </p>
      </Hero>

      <main className="page-shell about-page">
        <Button asChild variant="outline" className="h-10 rounded-full">
          <Link href="/">
            <ArrowLeft aria-hidden />
            Back to roster
          </Link>
        </Button>

        <section className="about-shows" aria-labelledby="about-shows">
          <h2 id="about-shows" className="section-title">
            The shows
          </h2>
          <ul>
            {shows.map((show) => {
              const slug = show.slug as SeriesSlug;
              const href = SHOW_PAGES[slug];
              const label = SERIES_LABELS[slug] ?? show.name;
              // Only the SVU and FBI episodes that tie into the Chicago shows are listed.
              const kind = slug === "svu" || slug === "fbi" ? "related episode" : "episode";

              return (
                <li key={slug}>
                  <span className="tile" data-show={slug} aria-hidden="true">
                    {SERIES_ICONS[slug] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={SERIES_ICONS[slug]} alt="" className="tile-logo" />
                    )}
                  </span>
                  {href ? (
                    <Link href={href} className="about-show-name">
                      {label}
                    </Link>
                  ) : (
                    <span className="about-show-name">{label}</span>
                  )}
                  <span className="episode-meta">
                    {show.count} {kind}
                    {show.count === 1 ? "" : "s"}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="about-facts">
          <section>
            <h2>The order</h2>
            <p>
              Episodes follow the story’s timeline, which can differ from the dates they aired. The
              timeline is the work of{" "}
              <a href={TIMELINE_URL} target="_blank" rel="noreferrer">
                Game Over Gallery / petitcartonvert
              </a>
              .
            </p>
          </section>
          <section>
            <h2>Updates</h2>
            <p>
              The list is checked every day against the{" "}
              <a href={dataset.sourceSheetUrl} target="_blank" rel="noreferrer">
                community spreadsheet
              </a>
              . New episodes appear here after they’re added there.
            </p>
          </section>
          <section>
            <h2>Your progress</h2>
            <p>
              What you’ve watched is saved in this browser, with no account needed. It won’t carry
              over to other devices, and clearing your browser data removes it.
            </p>
          </section>
          <section>
            <h2>Corrections</h2>
            <p>
              Think an episode is in the wrong place? Leave a comment on the spreadsheet or on the{" "}
              <a href={TIMELINE_URL} target="_blank" rel="noreferrer">
                timeline post
              </a>
              , where the order is decided.
            </p>
          </section>
          <section>
            <h2>Who makes this</h2>
            <p>
              <a href="https://asit.work" target="_blank" rel="author noopener">
                Asit Khanda
              </a>{" "}
              builds and maintains this site as a fan project.
            </p>
          </section>
        </div>

        <SiteFooter syncedAt={dataset.syncedAt} />
      </main>
    </>
  );
}
