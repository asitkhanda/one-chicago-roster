import { ShowGuide } from "@/components/ShowGuide";
import { guideMetadata } from "@/lib/guides";

export const metadata = guideMetadata("med");

export default function ChicagoMedWatchOrderPage() {
  return <ShowGuide slug="med" />;
}
