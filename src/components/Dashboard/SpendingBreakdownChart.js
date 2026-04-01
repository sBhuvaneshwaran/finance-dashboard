import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "../../styles/charts.css";

const COLORS = ["#6366f1","#10b981","#ef4444","#f59e0b","#3b82f6","#ec4899","#14b8a6","#8b5cf6","#f97316","#84cc16"];
const RADIAN = Math.PI / 180;

const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>{`${(percent*100).toFixed(0)}%`}</text>;
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="ct-label">{payload[0].name}</p>
        <p style={{ color: payload[0].payload.fill }} className="ct-value">₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function SpendingBreakdownChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="empty-state"><span className="empty-state-icon">🥧</span><p>No spending data</p></div>;
  }
  const colored = data.map((d, i) => ({ ...d, fill: COLORS[i % COLORS.length] }));
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={colored} cx="50%" cy="50%" innerRadius={65} outerRadius={100} paddingAngle={3} dataKey="value" labelLine={false} label={CustomLabel}>
          {colored.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
          formatter={(value) => <span style={{ color: "var(--text-secondary)" }}>{value}</span>} />
      </PieChart>
    </ResponsiveContainer>
  );
}
