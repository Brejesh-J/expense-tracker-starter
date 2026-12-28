import { useState } from 'react'
import { categories, categoryColors } from './categories.js'
import { formatDate, formatMoney } from './format.js'

function TransactionList({ transactions, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }

  // Newest first; the copy keeps the parent's array untouched.
  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );

  const handleDeleteClick = (transaction) => {
    if (window.confirm(`Delete "${transaction.description}"?`)) {
      onDelete(transaction.id);
    }
  };

  return (
    <section className="panel transactions">
      <div className="transactions-header">
        <h2>Transactions</h2>
        <div className="filters">
          <select aria-label="Filter by type" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select aria-label="Filter by category" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {sortedTransactions.length === 0 ? (
        <p className="empty">Nothing to show. Change the filters or add a transaction.</p>
      ) : (
        <ul className="ledger">
          {sortedTransactions.map(t => (
            <li key={t.id}>
              <span className="dot" style={{ background: categoryColors[t.category] }} />
              <div className="ledger-what">
                <span className="ledger-description">{t.description}</span>
                <span className="ledger-meta">
                  <span className="ledger-category">{t.category}</span>
                  <time dateTime={t.date}>{formatDate(t.date)}</time>
                </span>
              </div>
              <span className={t.type === "income" ? "amount income-amount" : "amount"}>
                {t.type === "income" ? "+" : "−"}{formatMoney(t.amount)}
              </span>
              <button
                type="button"
                className="delete-btn"
                aria-label={`Delete ${t.description}`}
                onClick={() => handleDeleteClick(t)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TransactionList
