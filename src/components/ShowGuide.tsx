import { CaretDown } from "@phosphor-icons/react/dist/ssr";

import { EpisodeTable } from "@/components/EpisodeTable";
import { GuideLinks } from "@/components/GuideLinks";
import { GuideTable } from "@/components/GuidePage";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { loadDataset } from "@/lib/episodes";

const NAMES = { fire: "Chicago Fire", pd: "Chicago P.D.", med: "Chicago Med" };

export function ShowGuide({ slug }: { slug: keyof typeof NAMES }) {
  const name = NAMES[slug];
  const dataset = loadDataset();
  const episodes = dataset.episodes.filter((episode) => episode.seriesSlug === slug);
  const seasons = Math.max(...episodes.map((episode) => episode.season ?? 0));

  return (
    <EpisodeTable key={slug} dataset={dataset} initialSlug={slug} heading={`${name} watch order`}>
      <section className="about-content after-list">
        <GuideLinks />
        <p>
          {episodes.length} {name} episodes across {seasons} seasons, in in-universe order. The
          overall number shows where each one falls in the full One Chicago timeline.
        </p>
        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button variant="outline">
              All {episodes.length} {name} episodes
              <CaretDown aria-hidden />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent forceMount className="mt-3 data-[state=closed]:hidden">
            <GuideTable episodes={episodes} />
          </CollapsibleContent>
        </Collapsible>
      </section>
    </EpisodeTable>
  );
}
