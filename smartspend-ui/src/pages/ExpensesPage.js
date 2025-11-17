import React, { useEffect, useState } from "react";
import { getExpenses } from "../api/expensesApi";

function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      console.error("Error loading expenses:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ padding: 20 }}>Loading expenses...</p>;

  return (
    <div style={{ padding: "25px" }}>
      <h1>Expenses</h1>
      {expenses.length === 0 && <p>No expenses found.</p>}

      <ul>
        {expenses.map((exp) => (
          <li key={exp.expenseId}>
            <strong>€{exp.amount}</strong> — {exp.description || "No description"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpensesPage;
