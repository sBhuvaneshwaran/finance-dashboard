import "../../styles/summarycard.css";

const CARD_CONFIGS = {
  balance: { label: "Total Balance", icon: "💼", gradient: "var(--gradient-purple)", glow: "rgba(99,102,241,0.2)" },
  income:  { label: "Total Income",  icon: "📈", gradient: "var(--gradient-green)",  glow: "rgba(16,185,129,0.2)" },
  expense: { label: "Total Expenses",icon: "📉", gradient: "var(--gradient-red)",    glow: "rgba(239,68,68,0.2)" },
  savings: { label: "Savings Rate",  icon: "🏦", gradient: "var(--gradient-blue)",   glow: "rgba(59,130,246,0.2)" },
};

export default function SummaryCard({ type, value, change }) {
  const config = CARD_CONFIGS[type];
  const isPositive = change >= 0;
  const formatValue = () => {
    if (type === "savings") return `${value.toFixed(1)}%`;
    return `₹${Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
  };

  return (
    <div className="summary-card fade-in">
      <div className="sc-icon-wrap" style={{ background: config.gradient }}>
        <span className="sc-icon">{config.icon}</span>
      </div>
      <div className="sc-body">
        <p className="sc-label">{config.label}</p>
        <h3 className="sc-value">{formatValue()}</h3>
        <p className={`sc-change ${isPositive ? "positive" : "negative"}`}>
          {isPositive ? "▲" : "▼"} {Math.abs(change).toFixed(1)}% vs last month
        </p>
      </div>
    </div>
  );
}
