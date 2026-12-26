"use client";

import { Moon, Sun } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();
  const label = darkMode ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="hero-settings"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {/* CSS picks the icon, so the right one shows before the page is interactive. */}
      <Sun className="theme-icon-sun size-5" aria-hidden />
      <Moon className="theme-icon-moon size-5" aria-hidden />
    </Button>
  );
}
