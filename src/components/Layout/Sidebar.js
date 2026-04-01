import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "../../styles/sidebar.css";

const NAV_ITEMS = [
  { to: "/dashboard", icon: "📊", label: "Dashboard" },
  { to: "/transactions", icon: "💳", label: "Transactions" },
  { to: "/insights", icon: "💡", label: "Insights" },
];

export default function Sidebar() {
  const { state } = useApp();
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">💰</span>
        <span className="brand-name">FinTrack</span>
      </div>
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="role-badge">
          <span
            className="role-dot"
            style={{ background: state.role === "admin" ? "#10b981" : "#6366f1" }}
          ></span>
          <span className="role-text">{state.role === "admin" ? "Admin" : "Viewer"}</span>
        </div>
      </div>
    </aside>
  );
}
