import { useApp } from "../context/AppContext";
import { getBalanceTrend, getCategoryBreakdown } from "../data/mockData";
import SummaryCard from "../components/Dashboard/SummaryCard";
import BalanceTrendChart from "../components/Dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "../components/Dashboard/SpendingBreakdownChart";
import RecentTransactions from "../components/Dashboard/RecentTransactions";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { state } = useApp();
  const txs = state.transactions;

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}`;

  const filterByMonth = (m) => txs.filter((t) => t.date.startsWith(m));
  const curTxs = filterByMonth(currentMonth);
  const prevTxs = filterByMonth(prevMonth);

  const sum = (arr, type) => arr.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);
  const curIncome = sum(curTxs, "income");
  const curExpense = sum(curTxs, "expense");
  const prevIncome = sum(prevTxs, "income");
  const prevExpense = sum(prevTxs, "expense");
  const curBalance = curIncome - curExpense;
  const prevBalance = prevIncome - prevExpense;
  const pct = (cur, prev) => (prev === 0 ? 0 : ((cur - prev) / prev) * 100);
  const savingsRate = curIncome > 0 ? ((curIncome - curExpense) / curIncome) * 100 : 0;
  const prevSavingsRate = prevIncome > 0 ? ((prevIncome - prevExpense) / prevIncome) * 100 : 0;

  const trendData = getBalanceTrend(txs);
  const breakdownData = getCategoryBreakdown(txs);

  return (
    <div className="dashboard-page fade-in">
      <div className="summary-cards-grid">
        <SummaryCard type="balance" value={curBalance} change={pct(curBalance, prevBalance)} />
        <SummaryCard type="income" value={curIncome} change={pct(curIncome, prevIncome)} />
        <SummaryCard type="expense" value={curExpense} change={pct(curExpense, prevExpense)} />
        <SummaryCard type="savings" value={savingsRate} change={savingsRate - prevSavingsRate} />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">Balance Trend</h3>
              <p className="chart-subtitle">Income vs Expenses over time</p>
            </div>
          </div>
          <BalanceTrendChart data={trendData} />
        </div>
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">Spending Breakdown</h3>
              <p className="chart-subtitle">Expenses by category</p>
            </div>
          </div>
          <SpendingBreakdownChart data={breakdownData} />
        </div>
      </div>

      <RecentTransactions transactions={txs.slice(0, 6)} />
    </div>
  );
}
