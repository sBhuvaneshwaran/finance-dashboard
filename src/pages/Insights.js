import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { getCategoryBreakdown, getBalanceTrend } from "../data/mockData";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
} from "recharts";
import "../styles/insights.css";

const COLORS = ["#6366f1","#10b981","#ef4444","#f59e0b","#3b82f6","#ec4899","#14b8a6","#8b5cf6","#f97316","#84cc16"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="ct-label">{label}</p>
        <p style={{ color: payload[0].color }} className="ct-value">₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function Insights() {
  const { state } = useApp();
  const txs = state.transactions;

  const breakdown = useMemo(() => getCategoryBreakdown(txs), [txs]);
  const trend     = useMemo(() => getBalanceTrend(txs), [txs]);

  const totalExpense  = breakdown.reduce((s, b) => s + b.value, 0);
  const topCategory   = breakdown[0] || null;
  const incomeTotal   = txs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenseTotal  = txs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const netSavings    = incomeTotal - expenseTotal;
  const savingsRate   = incomeTotal > 0 ? (netSavings / incomeTotal) * 100 : 0;
  const avgExpense    = trend.length > 0 ? trend.reduce((s, m) => s + m.expense, 0) / trend.length : 0;
  const lastTwo       = trend.slice(-2);
  const curMonth      = lastTwo[1];
  const prevMonthData = lastTwo[0];

  const insightCards = [
    {
      icon: "🔥", label: "Highest Spending Category",
      value: topCategory ? topCategory.name : "—",
      sub: topCategory ? `₹${topCategory.value.toLocaleString()} (${((topCategory.value/totalExpense)*100).toFixed(1)}% of total)` : "No data",
      color: "#ef4444",
    },
    {
      icon: "💰", label: "Net Savings (All Time)",
      value: `₹${netSavings.toLocaleString()}`,
      sub: `Overall savings rate: ${savingsRate.toFixed(1)}%`,
      color: netSavings >= 0 ? "#10b981" : "#ef4444",
    },
    {
      icon: "📅", label: "Avg Monthly Expense",
      value: `₹${avgExpense.toLocaleString("en-US",{maximumFractionDigits:0})}`,
      sub: `Across ${trend.length} month${trend.length !== 1 ? "s" : ""}`,
      color: "#f59e0b",
    },
    {
      icon: "📊", label: "Monthly Comparison",
      value: curMonth ? `${curMonth.month}: ₹${curMonth.expense.toLocaleString()}` : "—",
      sub: prevMonthData && curMonth
        ? `vs ${prevMonthData.month}: ₹${prevMonthData.expense.toLocaleString()} (${curMonth.expense > prevMonthData.expense ? "▲" : "▼"} ₹${Math.abs(curMonth.expense - prevMonthData.expense).toLocaleString()})`
        : "Not enough data",
      color: "#6366f1",
    },
  ];

  const colored = breakdown.slice(0,7).map((b, i) => ({ ...b, fill: COLORS[i % COLORS.length] }));

  return (
    <div className="insights-page fade-in">
      {/* Insight Cards */}
      <div className="insight-cards-grid">
        {insightCards.map((ins, i) => (
          <div key={i} className="insight-card card" style={{ "--insight-color": ins.color }}>
            <div className="ins-icon-wrap" style={{ background: `${ins.color}20` }}>
              <span className="ins-icon">{ins.icon}</span>
            </div>
            <div className="ins-body">
              <p className="ins-label">{ins.label}</p>
              <h3 className="ins-value" style={{ color: ins.color }}>{ins.value}</h3>
              <p className="ins-sub">{ins.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="chart-card">
        <div className="chart-card-header">
          <div>
            <h3 className="chart-card-title">Spending by Category</h3>
            <p className="chart-subtitle">Total expenses grouped by category</p>
          </div>
        </div>
        {colored.length === 0 ? (
          <div className="empty-state"><span className="empty-state-icon">📊</span><p>No expense data</p></div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={colored} margin={{ top:8, right:16, left:0, bottom:0 }} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill:"var(--text-muted)", fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:"var(--text-muted)", fontSize:12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[6,6,0,0]}>
                {colored.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Monthly Table */}
      <div className="chart-card">
        <div className="chart-card-header">
          <h3 className="chart-card-title">Monthly Summary</h3>
        </div>
        {trend.length === 0 ? (
          <div className="empty-state"><span className="empty-state-icon">📅</span><p>No monthly data</p></div>
        ) : (
          <div className="monthly-table-wrap">
            <table className="monthly-table">
              <thead>
                <tr>
                  <th>Month</th><th>Income</th><th>Expenses</th><th>Net Balance</th><th>Savings Rate</th>
                </tr>
              </thead>
              <tbody>
                {[...trend].reverse().map((row, i) => {
                  const sr = row.income > 0 ? ((row.income - row.expense) / row.income) * 100 : 0;
                  return (
                    <tr key={i} className="tx-row">
                      <td className="month-name">{row.month}</td>
                      <td className="amount-income">+₹{row.income.toLocaleString()}</td>
                      <td className="amount-expense">-₹{row.expense.toLocaleString()}</td>
                      <td className={row.balance >= 0 ? "amount-income" : "amount-expense"}>
                        {row.balance >= 0 ? "+" : ""}₹{row.balance.toLocaleString()}
                      </td>
                      <td>
                        <span className={`savings-rate-badge ${sr >= 20 ? "good" : sr >= 0 ? "ok" : "bad"}`}>
                          {sr.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
