import { useMemo } from "react";
import Editor from "../components/Editor";
import PageList from "../components/PageList";
import { useAppStore } from "../store/useAppStore";

const NotesPage = () => {
  const pages = useAppStore((state) => state.pages);
  const activePageId = useAppStore((state) => state.activePageId);
  const addPage = useAppStore((state) => state.addPage);
  const setActivePage = useAppStore((state) => state.setActivePage);
  const deletePage = useAppStore((state) => state.deletePage);

  const currentPage = useMemo(() => pages.find((page) => page.id === activePageId) ?? pages[0], [activePageId, pages]);

  if (!currentPage) {
    return null;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <PageList
        pages={pages}
        activePageId={currentPage.id}
        onCreatePage={addPage}
        onSelectPage={setActivePage}
        onDeletePage={deletePage}
      />
      <Editor page={currentPage} />
    </div>
  );
};

export default NotesPage;
