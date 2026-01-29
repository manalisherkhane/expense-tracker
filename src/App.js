import React, { useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([
  {
    id: 1,
    amount: 200,
    category: "Food",
    description: "Lunch",
    date: "2026-01-25"
  },
  {
    id: 2,
    amount: 100,
    category: "Transport",
    description: "Bus fare",
    date: "2026-01-26"
  }
]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddExpense = () => {
    if (!title || !amount) {
      alert("Please enter both title and amount");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  return (
    <div className="App">
      <h1>Expense Tracker</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={handleAddExpense}>Add Expense</button>
      </div>

      <h2>Expenses</h2>
      <ul>
        {expenses.map((expense) => (
          <li key={expense.id}>
            {expense.title}: ${expense.amount.toFixed(2)}
            <button onClick={() => handleDelete(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

