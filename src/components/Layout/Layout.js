import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Alert from "./Alert";
import { useApp } from "../../context/AppContext";
import "../../styles/layout.css";

export default function Layout() {
  const { state } = useApp();
  return (
    <div className={`app-root ${state.darkMode ? "dark" : "light"}`}>
      <Alert />
      <Sidebar />
      <div className="main-area">
        <Navbar />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
