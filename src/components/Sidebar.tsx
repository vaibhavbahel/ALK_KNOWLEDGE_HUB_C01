import {
  BarChart3,
  ChevronLeft,
  Database,
  FileUp,
  FlaskConical,
  LayoutDashboard,
  Library,
  Menu,
  Search,
  Settings,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useResearchGroup } from "../context/ResearchGroupContext";

const navigation = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/search", label: "Guided search", icon: Search },
  { to: "/data-library", label: "Data library", icon: Database },
  { to: "/compare", label: "Compare datasets", icon: BarChart3 },
  { to: "/upload", label: "Register data", icon: FileUp },
  { to: "/templates", label: "Templates", icon: Library },
  { to: "/research-group", label: "Research group", icon: UsersRound },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const { group, currentUser } = useResearchGroup();

  return (
    <>
      <button className="mobile-menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
        <Menu size={21} />
      </button>
      {open && <button className="sidebar-backdrop" onClick={() => setOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${open ? "sidebar--open" : ""}`}>
        <div className="sidebar__brand">
          <div className="brand-mark">
            <FlaskConical size={22} />
          </div>
          <div>
            <strong>ALK Research</strong>
            <span>Knowledge Hub</span>
          </div>
          <button className="sidebar__close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={19} />
          </button>
        </div>

        <div className="sidebar__workspace">
          <span className="workspace-icon">RG</span>
          <div>
            <small>Research group</small>
            <strong>{group.shortName}</strong>
          </div>
          <ChevronLeft size={15} />
        </div>

        <nav className="sidebar__nav">
          <span className="sidebar__label">Workspace</span>
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__context">
          <div className="sidebar__context-title">
            <Sparkles size={15} />
            Research context
          </div>
          <strong>Active pilot stability</strong>
          <span>Birch allergen extract</span>
          <div className="context-progress">
            <i />
          </div>
          <small>3 of 4 context signals active</small>
        </div>

        <div className="sidebar__footer">
          <a href="#settings">
            <Settings size={18} />
            Settings
          </a>
          <NavLink to="/profile" onClick={() => setOpen(false)} className="profile" aria-label="Open profile">
            <span className="profile__avatar">{currentUser.initials}</span>
            <div>
              <strong>{currentUser.name}</strong>
              <span>{currentUser.role}</span>
            </div>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
