import { ShowGuide } from "@/components/ShowGuide";
import { guideMetadata } from "@/lib/guides";

export const metadata = guideMetadata("fire");

export default function ChicagoFireWatchOrderPage() {
  return <ShowGuide slug="fire" />;
}
