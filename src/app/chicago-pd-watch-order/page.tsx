import { ShowGuide } from "@/components/ShowGuide";
import { guideMetadata } from "@/lib/guides";

export const metadata = guideMetadata("pd");

export default function ChicagoPdWatchOrderPage() {
  return <ShowGuide slug="pd" />;
}
