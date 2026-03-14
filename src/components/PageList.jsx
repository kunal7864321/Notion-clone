import { FilePlus2, MoreHorizontal, Trash2 } from "lucide-react";
import { memo } from "react";
import { cn } from "../utils/cn";

const formatUpdatedAt = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

const PageList = memo(({ pages, activePageId, onCreatePage, onSelectPage, onDeletePage }) => (
  <section className="rounded-[28px] border border-white/40 bg-white/65 p-5 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-700 dark:text-accent-300">
          Pages
        </p>
        <h3 className="mt-2 text-lg font-semibold text-ink-900 dark:text-white">Workspace notes</h3>
      </div>
      <button
        type="button"
        onClick={onCreatePage}
        className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-ink-900"
      >
        <FilePlus2 className="h-4 w-4" />
        New page
      </button>
    </div>

    <div className="space-y-3">
      {pages.map((page) => (
        <article
          key={page.id}
          className={cn(
            "group flex items-start justify-between rounded-3xl border px-4 py-4 transition",
            page.id === activePageId
              ? "border-transparent bg-ink-900 text-white shadow-soft dark:bg-white dark:text-ink-900"
              : "border-transparent bg-ink-50/70 text-ink-700 hover:border-ink-200 hover:bg-white dark:bg-ink-800/80 dark:text-ink-100 dark:hover:border-white/10 dark:hover:bg-ink-800",
          )}
        >
          <button type="button" onClick={() => onSelectPage(page.id)} className="flex flex-1 items-start gap-3 text-left">
            <span className="text-xl">{page.icon}</span>
            <div>
              <p className="font-semibold">{page.title}</p>
              <p
                className={cn(
                  "mt-1 text-xs",
                  page.id === activePageId ? "text-white/70 dark:text-ink-600" : "text-ink-500 dark:text-ink-400",
                )}
              >
                Updated {formatUpdatedAt(page.updatedAt)}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
            <button type="button" className="rounded-full p-2" aria-label="Page options">
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {pages.length > 1 ? (
              <button
                type="button"
                onClick={() => onDeletePage(page.id)}
                className="rounded-full p-2 text-rose-500"
                aria-label={`Delete ${page.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  </section>
));

PageList.displayName = "PageList";

export default PageList;
