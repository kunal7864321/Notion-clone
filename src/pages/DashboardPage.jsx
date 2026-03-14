import { Activity, Clock3, Layers3, NotebookTabs } from "lucide-react";
import { useMemo } from "react";
import { useAppStore } from "../store/useAppStore";

const DashboardPage = () => {
  const pages = useAppStore((state) => state.pages);

  const stats = useMemo(() => {
    const totalBlocks = pages.reduce((sum, page) => sum + page.blocks.length, 0);
    const checkedItems = pages.reduce(
      (sum, page) => sum + page.blocks.filter((block) => block.type === "checklist" && block.checked).length,
      0,
    );

    return [
      { label: "Pages", value: pages.length, icon: NotebookTabs },
      { label: "Blocks", value: totalBlocks, icon: Layers3 },
      { label: "Done", value: checkedItems, icon: Activity },
      { label: "Focus", value: "2h", icon: Clock3 },
    ];
  }, [pages]);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
      <section className="rounded-[32px] border border-white/40 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-700 dark:text-accent-300">
          Dashboard
        </p>
        <h3 className="mt-3 font-display text-4xl text-ink-900 dark:text-white">
          Build a thoughtful system, not a pile of sticky notes.
        </h3>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-600 dark:text-ink-300">
          Momentum blends planning, block editing, and markdown-friendly notes into a focused workspace inspired by
          Notion while keeping everything fast and local-first.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <article
              key={label}
              className="rounded-[28px] border border-ink-100 bg-gradient-to-br from-white to-ink-50 p-5 transition hover:-translate-y-1 dark:border-white/10 dark:from-ink-800 dark:to-ink-900"
            >
              <Icon className="h-5 w-5 text-accent-500" />
              <p className="mt-4 text-3xl font-bold text-ink-900 dark:text-white">{value}</p>
              <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[32px] border border-white/40 bg-ink-900 p-6 text-white shadow-soft dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-300">Workflow</p>
        <h3 className="mt-3 text-2xl font-semibold">A writing surface that keeps your next step visible.</h3>
        <div className="mt-6 space-y-4 text-sm text-white/75">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            Capture ideas as text, code, bullets, or checklists.
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            Drag blocks to restructure a page without breaking your flow.
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            Preview markdown instantly before sharing or exporting.
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
