"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <button
      aria-label="Toggle theme"
      className="grid h-10 w-10 place-items-center rounded-md border border-white/12 bg-white/8 text-white"
      onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
      type="button"
    >
      {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
