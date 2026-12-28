import { Bar, BarChart, LabelList, Tooltip, XAxis, YAxis } from 'recharts'

const formatAmount = (value) => `$${value.toLocaleString()}`;

function SpendingChart({ transactions }) {
  const totals = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });

  const data = Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <BarChart
          data={data}
          layout="vertical"
          style={{ width: '100%', height: data.length * 36 }}
          margin={{ top: 0, right: 60, bottom: 0, left: 0 }}
          responsive
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="category"
            width="auto"
            tickLine={false}
          />
          <Tooltip formatter={(value) => [formatAmount(value), "Spent"]} />
          <Bar dataKey="amount" fill="#2a78d6" barSize={20} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="amount" position="right" formatter={formatAmount} fill="#333" fontSize={13} />
          </Bar>
        </BarChart>
      )}
    </div>
  );
}

export default SpendingChart
