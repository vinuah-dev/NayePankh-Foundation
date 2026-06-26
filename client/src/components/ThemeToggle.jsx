import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { dark, toggle } = useTheme();
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-ink-mute transition hover:text-plume-600 dark:border-white/15 dark:text-paper/70">
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
