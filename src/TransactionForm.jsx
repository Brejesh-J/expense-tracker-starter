import { useState } from 'react'
import { categories } from './categories.js'

function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedDescription = description.trim();
    if (!trimmedDescription || !amount) return;

    onAdd({
      id: Date.now(),
      description: trimmedDescription,
      amount: Number(amount),
      type,
      category,
      // en-CA formats as YYYY-MM-DD, using the local date rather than UTC.
      date: new Date().toLocaleDateString('en-CA'),
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  return (
    <section className="panel add-transaction">
      <h2>Add a transaction</h2>
      <form onSubmit={handleSubmit}>
        <fieldset className="type-toggle">
          <legend className="sr-only">Type</legend>
          {["expense", "income"].map(option => (
            <label key={option}>
              <input
                type="radio"
                name="type"
                value={option}
                checked={type === option}
                onChange={(e) => setType(e.target.value)}
              />
              <span>{option === "income" ? "Income" : "Expense"}</span>
            </label>
          ))}
        </fieldset>
        <label className="field field-description">
          Description
          <input
            type="text"
            placeholder="Coffee with Sam"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>
        <label className="field">
          Amount
          <input
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </label>
        <label className="field">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <button type="submit">Add {type}</button>
      </form>
    </section>
  );
}

export default TransactionForm
