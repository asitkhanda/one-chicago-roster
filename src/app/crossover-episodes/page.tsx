import { GuidePage, GuideTable } from "@/components/GuidePage";
import { crossoverEvents } from "@/lib/crossovers";
import { loadDataset } from "@/lib/episodes";
import { guideMetadata } from "@/lib/guides";

export const metadata = guideMetadata("crossovers");

export default function CrossoverEpisodesPage() {
  const events = crossoverEvents(loadDataset().episodes);

  return (
    <GuidePage
      heading="One Chicago crossover episodes in order"
      intro={`${events.length} crossover events marked in the community timeline. Watch the episodes in each event from top to bottom.`}
    >
      <div className="about-content">
        {events.map((event, index) => (
          <section key={event[0].order}>
            <h2>
              Crossover {index + 1}: {event.map((episode) => episode.title).join(" / ")}
            </h2>
            <GuideTable episodes={event} showSeries />
          </section>
        ))}
      </div>
    </GuidePage>
  );
}
