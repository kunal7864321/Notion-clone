import { Menu, Search, Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const TopNavbar = ({ title, subtitle }) => (
  <header className="flex flex-col gap-4 rounded-[28px] border border-white/40 bg-white/65 p-5 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70 md:flex-row md:items-center md:justify-between">
    <div className="flex items-start gap-4">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-ink-200 bg-white text-ink-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-ink-800 dark:text-white lg:hidden"
        aria-label="Workspace navigation"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-700 dark:text-accent-300">
          Workspace
        </p>
        <h2 className="mt-2 text-2xl font-bold text-ink-900 dark:text-white">{title}</h2>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">{subtitle}</p>
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 rounded-full border border-white/50 bg-white/80 px-4 py-2 text-sm text-ink-500 dark:border-white/10 dark:bg-ink-800/80 dark:text-ink-300">
        <Search className="h-4 w-4" />
        <span>Search notes, tasks, and ideas</span>
      </div>
      <div className="hidden items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white dark:bg-accent-500 md:flex">
        <Sparkles className="h-4 w-4" />
        Synced locally
      </div>
      <ThemeToggle />
    </div>
  </header>
);

export default TopNavbar;
