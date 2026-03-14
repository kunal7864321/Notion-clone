import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import { useAutosave } from "./hooks/useAutosave";
import { useAppStore } from "./store/useAppStore";

const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const NotesPage = lazy(() => import("./pages/NotesPage"));
const TasksPage = lazy(() => import("./pages/TasksPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

const routeMeta = {
  "/": {
    title: "Dashboard",
    subtitle: "A quick pulse on your notes, tasks, and momentum.",
  },
  "/notes": {
    title: "Notes",
    subtitle: "Compose rich pages with draggable blocks and markdown preview.",
  },
  "/tasks": {
    title: "Tasks",
    subtitle: "Review checklist items pulled from every page in one calm board.",
  },
  "/settings": {
    title: "Settings",
    subtitle: "Tune the workspace and keep the experience tailored to your flow.",
  },
};

const App = () => {
  const location = useLocation();
  const initialize = useAppStore((state) => state.initialize);
  const persist = useAppStore((state) => state.persist);
  const hydrated = useAppStore((state) => state.hydrated);
  const pages = useAppStore((state) => state.pages);
  const activePageId = useAppStore((state) => state.activePageId);
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    initialize();
  }, [initialize]);

  useAutosave(() => {
    if (hydrated) {
      persist();
    }
  }, 600);

  const currentMeta = routeMeta[location.pathname] ?? routeMeta["/"];

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-50 text-ink-700 dark:bg-ink-950 dark:text-white">
        Loading workspace...
      </div>
    );
  }

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_32%),linear-gradient(180deg,_#fcfcfd_0%,_#f8fafc_45%,_#eef2ff_100%)] bg-grid bg-[size:18px_18px] px-4 py-4 text-ink-900 dark:bg-[radial-gradient(circle_at_top_left,_rgba(14,116,144,0.32),_transparent_25%),linear-gradient(180deg,_#020617_0%,_#0f172a_50%,_#111827_100%)] dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1600px] gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
          <div className="lg:hidden">
            <Sidebar />
          </div>
          <div className="hidden lg:block">
            <Sidebar />
          </div>

          <main className="flex min-w-0 flex-col gap-6">
            <TopNavbar title={currentMeta.title} subtitle={currentMeta.subtitle} />

            <Suspense
              fallback={
                <div className="rounded-[32px] border border-white/40 bg-white/65 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/70">
                  Loading page...
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/notes" element={<NotesPage />} />
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to={pages.length && activePageId ? "/notes" : "/"} replace />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
