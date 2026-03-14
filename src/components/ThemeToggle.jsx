import { MoonStar, SunMedium } from "lucide-react";
import { useAppStore } from "../store/useAppStore";

const ThemeToggle = () => {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/70 px-3 py-2 text-sm font-medium text-ink-700 shadow-soft backdrop-blur transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-ink-900/80 dark:text-ink-100"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
};

export default ThemeToggle;
