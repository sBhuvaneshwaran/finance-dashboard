import { useApp } from "../../context/AppContext";
import { useLocation } from "react-router-dom";
import "../../styles/navbar.css";

const PAGE_TITLES = {
  "/dashboard": "Dashboard Overview",
  "/transactions": "Transactions",
  "/insights": "Insights",
};

export default function Navbar() {
  const { state, dispatch } = useApp();
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || "FinTrack";

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1 className="page-title">{title}</h1>
        <span className="page-date">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
      <div className="navbar-right">
        <div className="role-switcher">
          <span className="switcher-label">Role:</span>
          <select
            id="role-select"
            className="role-select"
            value={state.role}
            onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">⚙ Admin</option>
          </select>
        </div>
        <button
          className="theme-toggle"
          onClick={() => dispatch({ type: "TOGGLE_DARK_MODE" })}
          title="Toggle dark mode"
          aria-label="Toggle dark mode"
        >
          {state.darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </header>
  );
}
