import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { ThemeToggle } from "./ThemeToggle";

type HeroProps = {
  /** Shorter version for pages other than the roster. */
  compact?: boolean;
  /** Set on the About page, to mark its link as the current page. */
  onAbout?: boolean;
  /** Extra buttons beside the theme toggle. */
  tools?: ReactNode;
  children: ReactNode;
};

export function Hero({ compact, onAbout, tools, children }: HeroProps) {
  return (
    <header className={compact ? "hero hero-compact" : "hero"}>
      <div className="hero-art" aria-hidden="true">
        <Image
          src="/images/header/one-chicago-collage.webp"
          alt=""
          width={720}
          height={1080}
          className="hero-art-image hero-art-dark"
          priority
        />
        {/* Same artwork without its black background. Lazy, so only the light theme loads it. */}
        <Image
          src="/images/header/one-chicago-collage-light.webp"
          alt=""
          width={720}
          height={1080}
          className="hero-art-image hero-art-light"
          loading="lazy"
        />
      </div>

      <div className="hero-inner">
        <div className="hero-bar">
          <Link href="/" className="hero-logo" aria-label="One Chicago Roster home">
            <Image
              src="/images/header/one-chicago-logo.webp"
              alt=""
              width={720}
              height={1080}
              className="hero-logo-image"
              priority
            />
          </Link>
          <div className="hero-tools">
            <Button asChild variant="ghost" className="hero-settings hero-about">
              <Link href="/about" aria-current={onAbout ? "page" : undefined}>
                About
              </Link>
            </Button>
            {tools}
            <ThemeToggle />
          </div>
        </div>
        <div className="hero-copy">{children}</div>
      </div>
    </header>
  );
}
