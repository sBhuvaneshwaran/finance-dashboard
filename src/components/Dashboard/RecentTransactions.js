import { useNavigate } from "react-router-dom";
import "../../styles/recenttx.css";

export default function RecentTransactions({ transactions }) {
  const navigate = useNavigate();

  if (!transactions || transactions.length === 0) {
    return (
      <div className="chart-card">
        <h3 className="section-title">Recent Transactions</h3>
        <div className="empty-state"><span className="empty-state-icon">📋</span><p>No transactions yet</p></div>
      </div>
    );
  }

  return (
    <div className="chart-card recent-tx-card">
      <div className="rtx-header">
        <h3 className="chart-card-title">Recent Transactions</h3>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate("/transactions")}>View All →</button>
      </div>
      <div className="rtx-list">
        {transactions.map((tx) => (
          <div key={tx.id} className="rtx-item">
            <div className="rtx-icon-wrap">
              <span className="rtx-icon">{tx.type === "income" ? "🟢" : "🔴"}</span>
            </div>
            <div className="rtx-details">
              <p className="rtx-description">{tx.description}</p>
              <p className="rtx-meta">
                <span className="rtx-category">{tx.category}</span>
                <span className="rtx-date">{new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
              </p>
            </div>
            <span className={tx.type === "income" ? "amount-income" : "amount-expense"}>
              {tx.type === "income" ? "+" : "-"}₹{tx.amount.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
