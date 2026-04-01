import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import "../../styles/alert.css";

export default function Alert() {
  const { state, dispatch } = useApp();
  const alert = state.alert;

  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => {
        dispatch({ type: "SET_ALERT", payload: null });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [alert, dispatch]);

  if (!alert) return null;

  return (
    <div className={`alert-popup ${alert.type || "info"} fade-in`}>
      <span className="alert-icon">
        {alert.type === "success" ? "✅" : alert.type === "error" ? "❌" : "ℹ️"}
      </span>
      <p className="alert-message">{alert.message}</p>
      <button 
        className="alert-close" 
        onClick={() => dispatch({ type: "SET_ALERT", payload: null })}
      >
        ✕
      </button>
    </div>
  );
}
