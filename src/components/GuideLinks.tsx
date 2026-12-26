import Link from "next/link";

import { Button } from "@/components/ui/button";
import { GUIDES } from "@/lib/guides";

export function GuideLinks() {
  return (
    <nav className="guide-links" aria-label="Watch order guides">
      <Button asChild variant="link" className="h-auto p-0 text-base text-(--brand)">
        <Link href="/">Full watch order</Link>
      </Button>
      {Object.values(GUIDES).map((guide) => (
        <Button key={guide.path} asChild variant="link" className="h-auto p-0 text-base text-(--brand)">
          <Link href={guide.path}>{guide.label}</Link>
        </Button>
      ))}
    </nav>
  );
}
