import { EpisodeTable } from "@/components/EpisodeTable";
import { GuideLinks } from "@/components/GuideLinks";
import { StructuredData } from "@/components/StructuredData";
import { loadDataset } from "@/lib/episodes";
import { buildItemListJsonLd, buildWebApplicationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  const dataset = loadDataset();

  return (
    <>
      <StructuredData
        data={[
          buildWebSiteJsonLd(),
          buildWebApplicationJsonLd(dataset),
          buildItemListJsonLd(dataset),
        ]}
      />
      <EpisodeTable dataset={dataset}>
        <section className="about-content after-list">
          <GuideLinks />
        </section>
      </EpisodeTable>
    </>
  );
}
