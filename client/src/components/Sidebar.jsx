
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  LogOut,
  GraduationCap,
  CalendarDays,
  NotebookPen,
  BookOpen,
  ChartNoAxesCombined,
  Timer,
  Bell,
  Settings,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const groups = [
  {
    label: "WORKSPACE",
    links: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/tasks", label: "My Tasks", icon: ClipboardList },
      { to: "/calendar", label: "Calendar", icon: CalendarDays },
      { to: "/notes", label: "My Notes", icon: NotebookPen },
      { to: "/subjects", label: "My Subjects", icon: BookOpen },
    ],
  },
  {
    label: "PRODUCTIVITY",
    links: [
      { to: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
      { to: "/focus", label: "Focus Timer", icon: Timer },
      { to: "/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "ACCOUNT",
    links: [
      { to: "/profile", label: "My Profile", icon: UserRound },
      { to: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><GraduationCap size={23} /></div>
        <span>TaskNest</span>
      </div>

      <nav className="sidebar-navigation">
        {groups.map((group) => (
          <div className="sidebar-section" key={group.label}>
            <p className="sidebar-label">{group.label}</p>
            {group.links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className="nav-link">
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/profile" className="profile-mini">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>
        </NavLink>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </aside>
  );
}
