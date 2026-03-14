import { BookOpenText, LayoutDashboard, Settings, SquareCheckBig } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../utils/cn";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/notes", label: "Notes", icon: BookOpenText },
  { to: "/tasks", label: "Tasks", icon: SquareCheckBig },
  { to: "/settings", label: "Settings", icon: Settings },
];

const Sidebar = () => (
  <aside className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-white/40 bg-white/70 p-5 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/75">
    <div className="absolute inset-x-6 top-0 h-24 rounded-full bg-accent-300/30 blur-3xl dark:bg-accent-700/20" />
    <div className="relative">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-700 dark:text-accent-300">
          Productivity OS
        </p>
        <h1 className="mt-3 font-display text-3xl text-ink-900 dark:text-white">Momentum</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
          A calm space for planning, notes, and focused execution.
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                isActive
                  ? "bg-ink-900 text-white shadow-soft dark:bg-white dark:text-ink-900"
                  : "text-ink-600 hover:bg-white/80 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white",
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>

    <div className="relative mt-auto rounded-3xl border border-amber-200/80 bg-sand p-4 text-sm text-ink-700 dark:border-white/10 dark:bg-ink-800 dark:text-ink-100">
      <p className="font-semibold">Today’s focus</p>
      <p className="mt-2 text-ink-500 dark:text-ink-300">Capture ideas fast, then shape them into blocks when you are ready.</p>
    </div>
  </aside>
);

export default Sidebar;
