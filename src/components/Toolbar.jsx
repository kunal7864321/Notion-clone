import { Plus } from "lucide-react";
import { blockTypeLabels } from "../utils/constants";

const blockTypes = Object.entries(blockTypeLabels);

const Toolbar = ({ onAddBlock, preview, onTogglePreview }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-white/40 bg-white/70 p-4 backdrop-blur dark:border-white/10 dark:bg-ink-900/70">
    <div className="flex flex-wrap gap-2">
      {blockTypes.map(([type, label]) => (
        <button
          key={type}
          type="button"
          onClick={() => onAddBlock(type)}
          className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3 py-2 text-sm font-medium text-ink-700 transition hover:-translate-y-0.5 hover:border-ink-300 hover:bg-white dark:border-white/10 dark:bg-ink-800 dark:text-ink-100"
        >
          <Plus className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>

    <button
      type="button"
      onClick={onTogglePreview}
      className="rounded-full bg-accent-500 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-600"
    >
      {preview ? "Edit blocks" : "Preview markdown"}
    </button>
  </div>
);

export default Toolbar;
