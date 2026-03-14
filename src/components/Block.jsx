import { GripVertical, Trash2 } from "lucide-react";
import { memo } from "react";
import { Draggable } from "react-beautiful-dnd";
import { cn } from "../utils/cn";

const baseInputClasses =
  "w-full rounded-2xl border border-transparent bg-transparent px-4 py-3 text-ink-800 outline-none transition placeholder:text-ink-400 focus:border-accent-300 focus:bg-white/80 dark:text-ink-50 dark:placeholder:text-ink-500 dark:focus:bg-ink-800";

const Block = memo(({ block, index, onChange, onDelete }) => (
  <Draggable draggableId={block.id} index={index}>
    {(provided, snapshot) => (
      <article
        ref={provided.innerRef}
        {...provided.draggableProps}
        className={cn(
          "group flex gap-3 rounded-[24px] border border-transparent bg-ink-50/70 p-2 transition dark:bg-ink-800/70",
          snapshot.isDragging && "border-accent-300 bg-white shadow-soft dark:bg-ink-800",
        )}
      >
        <button
          type="button"
          {...provided.dragHandleProps}
          className="mt-3 h-10 rounded-2xl p-2 text-ink-400 transition hover:bg-white hover:text-ink-700 dark:hover:bg-ink-700 dark:hover:text-ink-50"
          aria-label="Drag block"
        >
          <GripVertical className="h-5 w-5" />
        </button>

        <div className="flex-1">
          {block.type === "heading" ? (
            <input
              value={block.content}
              onChange={(event) => onChange({ content: event.target.value })}
              className={cn(baseInputClasses, "text-2xl font-bold")}
              placeholder="Heading"
            />
          ) : null}

          {block.type === "text" ? (
            <textarea
              value={block.content}
              onChange={(event) => onChange({ content: event.target.value })}
              className={cn(baseInputClasses, "min-h-[88px] resize-none")}
              placeholder="Write with markdown support..."
            />
          ) : null}

          {block.type === "bullet" ? (
            <div className="flex items-start gap-3">
              <span className="pt-4 text-lg text-accent-500">•</span>
              <input
                value={block.content}
                onChange={(event) => onChange({ content: event.target.value })}
                className={baseInputClasses}
                placeholder="List item"
              />
            </div>
          ) : null}

          {block.type === "checklist" ? (
            <label className="flex items-start gap-3 rounded-2xl px-1 py-2">
              <input
                type="checkbox"
                checked={Boolean(block.checked)}
                onChange={(event) => onChange({ checked: event.target.checked })}
                className="mt-3 h-5 w-5 rounded border-ink-300 text-accent-500 focus:ring-accent-400"
              />
              <input
                value={block.content}
                onChange={(event) => onChange({ content: event.target.value })}
                className={cn(baseInputClasses, block.checked && "text-ink-400 line-through dark:text-ink-500")}
                placeholder="Checklist item"
              />
            </label>
          ) : null}

          {block.type === "code" ? (
            <textarea
              value={block.content}
              onChange={(event) => onChange({ content: event.target.value })}
              className="min-h-[120px] w-full resize-none rounded-2xl border border-ink-200 bg-ink-900 px-4 py-3 font-mono text-sm text-emerald-300 outline-none transition focus:border-accent-400 dark:border-ink-700"
              placeholder="// Write code"
            />
          ) : null}
        </div>

        <button
          type="button"
          onClick={onDelete}
          className="h-10 rounded-2xl p-2 text-ink-400 opacity-0 transition group-hover:opacity-100 hover:bg-white hover:text-rose-500 dark:hover:bg-ink-700"
          aria-label="Delete block"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </article>
    )}
  </Draggable>
));

Block.displayName = "Block";

export default Block;
