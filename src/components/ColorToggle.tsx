"use client";

import { Palette } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";

import { useTheme } from "./ThemeProvider";

export function ColorToggle() {
  const { colorsEnabled, toggleColors } = useTheme();
  const label = colorsEnabled ? "Turn off show colors" : "Turn on show colors";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="hero-settings"
      onClick={toggleColors}
      aria-label={label}
      title={label}
    >
      <Palette className="size-5" weight={colorsEnabled ? "fill" : "regular"} aria-hidden />
    </Button>
  );
}
