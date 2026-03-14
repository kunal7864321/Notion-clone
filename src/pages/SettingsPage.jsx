import { DatabaseZap, MoonStar, ShieldCheck } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

const settings = [
  {
    title: "Theme mode",
    description: "Switch between a bright paper-like workspace and a darker focus mode.",
    icon: MoonStar,
  },
  {
    title: "Local persistence",
    description: "Everything is auto-saved to localStorage, so your workspace reloads instantly.",
    icon: DatabaseZap,
  },
  {
    title: "Private by default",
    description: "No backend is required for the demo experience, which keeps the data local to your device.",
    icon: ShieldCheck,
  },
];

const SettingsPage = () => (
  <section className="rounded-[32px] border border-white/40 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70">
    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-700 dark:text-accent-300">Settings</p>
    <h3 className="mt-3 text-2xl font-semibold text-ink-900 dark:text-white">Personalize your workspace</h3>

    <div className="mt-6 grid gap-4">
      {settings.map(({ title, description, icon: Icon }) => (
        <article
          key={title}
          className="flex flex-col gap-4 rounded-[28px] border border-ink-100 bg-gradient-to-br from-white to-ink-50 p-5 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:from-ink-800 dark:to-ink-900"
        >
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-accent-100 p-3 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-ink-900 dark:text-white">{title}</h4>
              <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">{description}</p>
            </div>
          </div>

          {title === "Theme mode" ? <ThemeToggle /> : null}
        </article>
      ))}
    </div>
  </section>
);

export default SettingsPage;
