import { create } from "zustand";
import { defaultData, STORAGE_KEY, THEME_KEY } from "../utils/constants";

const touchPage = (page) => ({
  ...page,
  updatedAt: new Date().toISOString(),
});

const createNewBlock = (type) => ({
  id: crypto.randomUUID(),
  type,
  content:
    type === "heading"
      ? "New heading"
      : type === "code"
        ? "// Write some code"
        : type === "checklist"
          ? "Checklist item"
          : type === "bullet"
            ? "List item"
            : "Start writing here...",
  checked: type === "checklist" ? false : undefined,
});

const createNewPage = () => ({
  id: crypto.randomUUID(),
  title: "Untitled Page",
  icon: "📄",
  updatedAt: new Date().toISOString(),
  blocks: [{ id: crypto.randomUUID(), type: "text", content: "Start with a quick note..." }],
});

export const useAppStore = create((set, get) => ({
  ...defaultData(),
  hydrated: false,
  initialize: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const storedTheme = localStorage.getItem(THEME_KEY);
    const fallback = defaultData();

    if (stored) {
      const parsed = JSON.parse(stored);
      set({
        pages: parsed.pages?.length ? parsed.pages : fallback.pages,
        activePageId: parsed.activePageId ?? fallback.activePageId,
        theme: storedTheme ?? parsed.theme ?? fallback.theme,
        hydrated: true,
      });
    } else {
      set({ ...fallback, theme: storedTheme ?? fallback.theme, hydrated: true });
    }

    document.documentElement.classList.toggle("dark", (storedTheme ?? get().theme) === "dark");
  },
  addPage: () => {
    const page = createNewPage();
    set((state) => ({
      pages: [page, ...state.pages],
      activePageId: page.id,
    }));
  },
  updatePageTitle: (pageId, title) =>
    set((state) => ({
      pages: state.pages.map((page) => (page.id === pageId ? touchPage({ ...page, title }) : page)),
    })),
  deletePage: (pageId) =>
    set((state) => {
      if (state.pages.length === 1) {
        return state;
      }

      const nextPages = state.pages.filter((page) => page.id !== pageId);
      const nextActivePageId =
        state.activePageId === pageId ? nextPages[0]?.id ?? state.activePageId : state.activePageId;

      return {
        pages: nextPages,
        activePageId: nextActivePageId,
      };
    }),
  setActivePage: (pageId) => set({ activePageId: pageId }),
  addBlock: (pageId, type) =>
    set((state) => ({
      pages: state.pages.map((page) =>
        page.id === pageId ? touchPage({ ...page, blocks: [...page.blocks, createNewBlock(type)] }) : page,
      ),
    })),
  updateBlock: (pageId, blockId, updates) =>
    set((state) => ({
      pages: state.pages.map((page) =>
        page.id === pageId
          ? touchPage({
              ...page,
              blocks: page.blocks.map((block) => (block.id === blockId ? { ...block, ...updates } : block)),
            })
          : page,
      ),
    })),
  deleteBlock: (pageId, blockId) =>
    set((state) => ({
      pages: state.pages.map((page) =>
        page.id === pageId
          ? touchPage({
              ...page,
              blocks: page.blocks.filter((block) => block.id !== blockId),
            })
          : page,
      ),
    })),
  reorderBlocks: (pageId, startIndex, endIndex) =>
    set((state) => ({
      pages: state.pages.map((page) => {
        if (page.id !== pageId) {
          return page;
        }

        const reordered = [...page.blocks];
        const [moved] = reordered.splice(startIndex, 1);
        reordered.splice(endIndex, 0, moved);

        return touchPage({
          ...page,
          blocks: reordered,
        });
      }),
    })),
  toggleTheme: () => {
    const nextTheme = get().theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem(THEME_KEY, nextTheme);
    set({ theme: nextTheme });
  },
  persist: () => {
    const { pages, activePageId, theme } = get();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        pages,
        activePageId,
        theme,
      }),
    );
  },
}));
