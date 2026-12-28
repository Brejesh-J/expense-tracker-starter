import { categoryColors } from './categories.js'
import { formatMoney } from './format.js'

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totals = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });
  const spending = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  const totalExpenses = spending.reduce((sum, [, amount]) => sum + amount, 0);
  // Round to cents so float error can't turn a break-even into "overspent".
  const balance = Math.round((totalIncome - totalExpenses) * 100) / 100;
  const overspent = balance < 0;
  // The bar represents income, or total spending once that is larger.
  const scale = Math.max(totalIncome, totalExpenses) || 1;
  const share = (amount) => `${(amount / scale) * 100}%`;

  return (
    <section className="summary" aria-label="Summary">
      <p className={overspent ? "balance overspent" : "balance"}>
        <span className="balance-amount">{formatMoney(Math.abs(balance))}</span>
        <span className="balance-note">
          {overspent ? "spent beyond your income of " : "left of your income of "}
          {formatMoney(totalIncome)}
        </span>
      </p>

      <div className="income-bar" aria-hidden="true">
        {spending.map(([category, amount]) => (
          <span
            key={category}
            title={`${category}: ${formatMoney(amount)}`}
            style={{ width: share(amount), background: categoryColors[category] }}
          />
        ))}
      </div>

      {spending.length === 0 ? (
        <p className="legend-empty">No expenses yet. Add one to see where your money goes.</p>
      ) : (
        <ul className="legend">
          {spending.map(([category, amount]) => (
            <li key={category}>
              <span className="dot" style={{ background: categoryColors[category] }} />
              <span className="legend-name">{category}</span>
              <span className="legend-amount">{formatMoney(amount)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="totals">
        <div>
          <dt>Money in</dt>
          <dd>{formatMoney(totalIncome)}</dd>
        </div>
        <div>
          <dt>Money out</dt>
          <dd>{formatMoney(totalExpenses)}</dd>
        </div>
      </dl>
    </section>
  );
}

export default Summary
