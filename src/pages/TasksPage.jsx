import { useMemo } from "react";
import { CheckCircle2, CircleDashed, ListTodo } from "lucide-react";
import { useAppStore } from "../store/useAppStore";

const TasksPage = () => {
  const pages = useAppStore((state) => state.pages);

  const tasks = useMemo(
    () =>
      pages.flatMap((page) =>
        page.blocks
          .filter((block) => block.type === "checklist")
          .map((block) => ({
            id: block.id,
            pageTitle: page.title,
            content: block.content,
            checked: Boolean(block.checked),
          })),
      ),
    [pages],
  );

  return (
    <section className="rounded-[32px] border border-white/40 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-accent-100 p-3 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
          <ListTodo className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-700 dark:text-accent-300">
            Tasks
          </p>
          <h3 className="mt-1 text-2xl font-semibold text-ink-900 dark:text-white">Checklist rollup</h3>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {tasks.map((task) => (
          <article
            key={task.id}
            className="rounded-[24px] border border-ink-100 bg-gradient-to-br from-white to-ink-50 p-5 dark:border-white/10 dark:from-ink-800 dark:to-ink-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-ink-500 dark:text-ink-300">{task.pageTitle}</p>
                <p className="mt-2 font-medium text-ink-900 dark:text-white">{task.content}</p>
              </div>
              {task.checked ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : (
                <CircleDashed className="h-5 w-5 text-amber-500" />
              )}
            </div>
          </article>
        ))}

        {tasks.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-ink-200 p-6 text-sm text-ink-500 dark:border-white/10 dark:text-ink-300">
            Add checklist blocks inside notes to see your task overview here.
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default TasksPage;
