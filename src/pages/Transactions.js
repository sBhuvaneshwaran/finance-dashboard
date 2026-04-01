import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import TransactionModal from "../components/Transactions/TransactionModal";
import "../styles/transactions.css";

const SORT_OPTIONS = [
  { value: "date-desc", label: "Date (Newest)" },
  { value: "date-asc",  label: "Date (Oldest)" },
  { value: "amount-desc", label: "Amount (High→Low)" },
  { value: "amount-asc",  label: "Amount (Low→High)" },
];

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, filters, role } = state;
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (filters.search)
      list = list.filter((t) =>
        t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        t.category.toLowerCase().includes(filters.search.toLowerCase())
      );
    if (filters.type !== "all") list = list.filter((t) => t.type === filters.type);
    if (filters.category !== "all") list = list.filter((t) => t.category === filters.category);
    list.sort((a, b) => {
      if (filters.sortBy === "date-desc")   return new Date(b.date) - new Date(a.date);
      if (filters.sortBy === "date-asc")    return new Date(a.date) - new Date(b.date);
      if (filters.sortBy === "amount-desc") return b.amount - a.amount;
      if (filters.sortBy === "amount-asc")  return a.amount - b.amount;
      return 0;
    });
    return list;
  }, [transactions, filters]);

  const setFilter = (key, val) => dispatch({ type: "SET_FILTER", payload: { [key]: val } });
  const handleEdit  = (tx) => { setEditingTx(tx); setModalOpen(true); };
  const handleDelete = (id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
    dispatch({ 
      type: "SET_ALERT", 
      payload: { message: "Transaction deleted successfully", type: "success" } 
    });
  };
  const handleAdd   = () => { setEditingTx(null); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditingTx(null); };

  const handleExport = () => {
    const headers = ["ID","Date","Description","Category","Amount","Type"];
    const rows = filtered.map((t) => [t.id, t.date, t.description, t.category, t.amount, t.type]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "transactions.csv";
    a.click();
  };

  const totalIncome  = filtered.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <div className="transactions-page fade-in">
      {/* Toolbar */}
      <div className="tx-toolbar card">
        <div className="tx-search-wrap">
          <span className="tx-search-icon">🔍</span>
          <input id="tx-search" type="text" placeholder="Search transactions..." value={filters.search}
            onChange={(e) => setFilter("search", e.target.value)} className="tx-search" aria-label="Search" />
          {filters.search && <button className="tx-clear" onClick={() => setFilter("search", "")} aria-label="Clear">✕</button>}
        </div>
        <div className="tx-filters">
          <select id="tx-type-filter" value={filters.type} onChange={(e) => setFilter("type", e.target.value)} aria-label="Filter by type">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select id="tx-category-filter" value={filters.category} onChange={(e) => setFilter("category", e.target.value)} aria-label="Filter by category">
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select id="tx-sort" value={filters.sortBy} onChange={(e) => setFilter("sortBy", e.target.value)} aria-label="Sort">
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="tx-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "RESET_FILTERS" })}>Reset</button>
          <button className="btn btn-ghost btn-sm" onClick={handleExport}>📥 Export</button>
          {role === "admin" && (
            <button id="add-transaction-btn" className="btn btn-primary btn-sm" onClick={handleAdd}>+ Add</button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="tx-stats-row">
        <div className="tx-stat card"><span className="tx-stat-label">Shown</span><strong className="tx-stat-value">{filtered.length}</strong></div>
        <div className="tx-stat card"><span className="tx-stat-label">Total Income</span><strong className="tx-stat-value amount-income">+₹{totalIncome.toLocaleString()}</strong></div>
        <div className="tx-stat card"><span className="tx-stat-label">Total Expenses</span><strong className="tx-stat-value amount-expense">-₹{totalExpense.toLocaleString()}</strong></div>
      </div>

      {/* Table / Empty */}
      {filtered.length === 0 ? (
        <div className="card"><div className="empty-state"><span className="empty-state-icon">🔍</span><p>No transactions match your filters.</p></div></div>
      ) : (
        <div className="tx-table-wrap card">
          <table className="tx-table" aria-label="Transactions">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th className="text-right">Amount</th>
                {role === "admin" && <th className="text-center">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="tx-row">
                  <td className="tx-date">{new Date(tx.date).toLocaleDateString("en-US", { month:"short", day:"numeric", year:"numeric" })}</td>
                  <td className="tx-desc">{tx.description}</td>
                  <td><span className="tx-cat-badge">{tx.category}</span></td>
                  <td><span className={`badge badge-${tx.type}`}>{tx.type}</span></td>
                  <td className={`text-right ${tx.type === "income" ? "amount-income" : "amount-expense"}`}>
                    {tx.type === "income" ? "+" : "-"}₹{tx.amount.toLocaleString()}
                  </td>
                  {role === "admin" && (
                    <td className="tx-actions-cell">
                      <button className="tx-action-btn" onClick={() => handleEdit(tx)} title="Edit" aria-label="Edit">✏️</button>
                      <button className="tx-action-btn danger" onClick={() => handleDelete(tx.id)} title="Delete" aria-label="Delete">🗑️</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && <TransactionModal transaction={editingTx} onClose={handleClose} />}
    </div>
  );
}
