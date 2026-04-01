import { createContext, useContext, useReducer, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

const AppContext = createContext(null);
const STORAGE_KEY = "finance_dashboard_state";

const initialState = {
  role: "viewer",
  darkMode: true,
  transactions: mockTransactions,
  filters: {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date-desc",
  },
  alert: null, // { message: string, type: 'success' | 'error' | 'info' }
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "TOGGLE_DARK_MODE":
      return { ...state, darkMode: !state.darkMode };
    case "SET_ALERT":
      return { ...state, alert: action.payload };
    case "ADD_TRANSACTION": {
      const newTx = { ...action.payload, id: Date.now() };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }
    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "RESET_FILTERS":
      return { ...state, filters: initialState.filters };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...init, ...parsed, filters: init.filters };
      }
    } catch (e) {}
    return init;
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ role: state.role, darkMode: state.darkMode, transactions: state.transactions })
    );
  }, [state.role, state.darkMode, state.transactions]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
