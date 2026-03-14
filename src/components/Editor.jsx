import { useMemo, useState } from "react";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import ReactMarkdown from "react-markdown";
import { FileText, Save } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { blocksToMarkdown } from "../utils/markdown";
import Block from "./Block";
import Toolbar from "./Toolbar";

const Editor = ({ page }) => {
  const [preview, setPreview] = useState(false);
  const updatePageTitle = useAppStore((state) => state.updatePageTitle);
  const addBlock = useAppStore((state) => state.addBlock);
  const updateBlock = useAppStore((state) => state.updateBlock);
  const deleteBlock = useAppStore((state) => state.deleteBlock);
  const reorderBlocks = useAppStore((state) => state.reorderBlocks);

  const markdown = useMemo(() => blocksToMarkdown(page.blocks), [page.blocks]);

  const handleDragEnd = ({ source, destination }) => {
    if (!destination || destination.index === source.index) {
      return;
    }

    reorderBlocks(page.id, source.index, destination.index);
  };

  const handleAddBlock = (type) => addBlock(page.id, type);

  return (
    <section className="flex h-full flex-col gap-4 rounded-[32px] border border-white/40 bg-white/65 p-5 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
            <Save className="h-3.5 w-3.5" />
            Auto-saved locally
          </div>
          <input
            value={page.title}
            onChange={(event) => updatePageTitle(page.id, event.target.value)}
            className="mt-4 w-full bg-transparent text-4xl font-bold tracking-tight text-ink-900 outline-none placeholder:text-ink-400 dark:text-white"
            placeholder="Untitled Page"
          />
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
            Arrange blocks, write in markdown, and preview the final page instantly.
          </p>
        </div>

        <div className="rounded-3xl border border-ink-200 bg-ink-50/80 p-4 text-sm text-ink-600 dark:border-white/10 dark:bg-ink-800/80 dark:text-ink-300">
          <p className="font-semibold text-ink-900 dark:text-white">{page.blocks.length} blocks</p>
          <p className="mt-1">Rich text, lists, checklists, and code in one flow.</p>
        </div>
      </div>

      <Toolbar onAddBlock={handleAddBlock} preview={preview} onTogglePreview={() => setPreview((value) => !value)} />

      {preview ? (
        <div className="prose prose-slate max-w-none flex-1 overflow-auto rounded-[28px] border border-dashed border-ink-200 bg-ink-50/70 p-6 dark:prose-invert dark:border-white/10 dark:bg-ink-800/70">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-ink-500 dark:text-ink-300">
            <FileText className="h-4 w-4" />
            Markdown preview
          </div>
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId={`blocks-${page.id}`}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex flex-1 flex-col gap-3 overflow-auto pr-1"
              >
                {page.blocks.map((block, index) => (
                  <Block
                    key={block.id}
                    block={block}
                    index={index}
                    onChange={(updates) => updateBlock(page.id, block.id, updates)}
                    onDelete={() => deleteBlock(page.id, block.id)}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </section>
  );
};

export default Editor;
