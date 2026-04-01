import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";

export default function TransactionModal({ transaction, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!transaction;

  const [form, setForm] = useState({
    date: transaction?.date || new Date().toISOString().slice(0, 10),
    description: transaction?.description || "",
    amount: transaction?.amount || "",
    category: transaction?.category || CATEGORIES[0],
    type: transaction?.type || "expense",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = "Description is required";
    if (!form.amount || +form.amount <= 0) errs.amount = "Enter a valid amount";
    if (!form.date) errs.date = "Date is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (isEdit) {
      dispatch({ type: "EDIT_TRANSACTION", payload: { ...transaction, ...payload } });
      dispatch({ 
        type: "SET_ALERT", 
        payload: { message: "Transaction updated successfully", type: "success" } 
      });
    } else {
      dispatch({ type: "ADD_TRANSACTION", payload });
      dispatch({ 
        type: "SET_ALERT", 
        payload: { message: "Transaction added successfully", type: "success" } 
      });
    }
    onClose();
  };

  const set = (key, val) => {
    setForm((p) => ({ ...p, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 className="modal-title" id="modal-title">{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Type</label>
            <div className="type-toggle">
              <label className={`type-opt ${form.type === "income" ? "active income" : ""}`}>
                <input type="radio" name="type" value="income" checked={form.type === "income"} onChange={() => set("type", "income")} />
                📈 Income
              </label>
              <label className={`type-opt ${form.type === "expense" ? "active expense" : ""}`}>
                <input type="radio" name="type" value="expense" checked={form.type === "expense"} onChange={() => set("type", "expense")} />
                📉 Expense
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="modal-desc">Description</label>
            <input id="modal-desc" type="text" value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="e.g. Monthly Salary" />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="modal-amount">Amount (₹)</label>
              <input id="modal-amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => set("amount", e.target.value)} placeholder="0.00" />
              {errors.amount && <span className="field-error">{errors.amount}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="modal-date">Date</label>
              <input id="modal-date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="modal-category">Category</label>
            <select id="modal-category" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? "Save Changes" : "Add Transaction"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
