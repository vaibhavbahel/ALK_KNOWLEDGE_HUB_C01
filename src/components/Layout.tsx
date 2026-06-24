import { Bell, CircleHelp, Command } from "lucide-react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-content">
        <header className="topbar">
          <div className="topbar__search">
            <Command size={15} />
            <span>Search anything</span>
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar__actions">
            <button aria-label="Help">
              <CircleHelp size={19} />
            </button>
            <button aria-label="Notifications" className="notification-button">
              <Bell size={19} />
              <i />
            </button>
            <span className="environment-label">Prototype workspace</span>
          </div>
        </header>
        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
