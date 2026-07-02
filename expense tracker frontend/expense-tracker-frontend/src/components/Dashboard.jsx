import ExpenseChart from "./ExpenseChart";
import MonthlyChart from "./MonthlyChart";
import { useEffect, useState } from "react";
import api from "../services/api";
import { FaPlus, FaSearch } from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(0);
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState(null);

  const [budgetAmount, setBudgetAmount] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const getExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const getBudget = async () => {
    try {
      const res = await api.get("/budget");

      if (res.data?.length > 0) {
        setBudget(Number(res.data[0].amount));
      } else {
        setBudget(0);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getExpenses();
    getBudget();
  }, []);

  const addBudget = async () => {
    if (!budgetAmount) {
      alert("Enter Budget Amount");
      return;
    }

    try {
      await api.post("/budget", {
        amount: budgetAmount,
      });

      setBudgetAmount("");
      getBudget();
    } catch (err) {
      console.log(err);
    }
  };

  const addExpense = async () => {
    if (!expenseName || !amount || !category || !date) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post("/expenses", {
        expense_name: expenseName,
        amount: Number(amount),
        category: category.toLowerCase(),
        expense_date: date,
      });

      setExpenseName("");
      setAmount("");
      setCategory("");
      setDate("");

      getExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await api.delete(`/expenses/${id}`);
      getExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const remainingBudget = budget - totalExpense;

  const filteredExpenses = expenses.filter((expense) => {
    const searchMatch = expense.expense_name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      selectedCategory === "All"
        ? true
        : expense.category?.toLowerCase() ===
          selectedCategory.toLowerCase();

    return searchMatch && categoryMatch;
  });
  const editExpense = (expense) => {
  setExpenseName(expense.name);
  setAmount(expense.amount);
  setCategory(expense.category);
  setDate(expense.date);

  setEditId(expense.id);
};

  return (
    <div className="dashboard">
      <h1 className="heading">Expense Tracker</h1>

      <h2 className="welcome">
        Hello, Munaf Hajir 👋
      </h2>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <p>Total Budget</p>
          <h2>₹{budget.toLocaleString()}</h2>
        </div>

        <div className="card">
          <p>Total Expense</p>
          <h2>₹{totalExpense.toLocaleString()}</h2>
        </div>

        <div className="card">
          <p>Remaining Budget</p>
          <h2>₹{remainingBudget.toLocaleString()}</h2>
        </div>
      </div>

      {/* SEARCH */}
      <div className="searchSection">
        <div className="searchBox">
          <FaSearch />
          <input
            placeholder="Search Expense"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <button className="actionBtn">
          + Add Expense
        </button>
      </div>

      {/* CATEGORY FILTER */}
      <div className="categoryFilters">
        <button onClick={() => setSelectedCategory("All")}>
          All
        </button>

        <button onClick={() => setSelectedCategory("food")}>
          Food
        </button>

        <button onClick={() => setSelectedCategory("health")}>
          Health
        </button>

        <button onClick={() => setSelectedCategory("travel")}>
          Travel
        </button>

        <button onClick={() => setSelectedCategory("shopping")}>
          Shopping
        </button>
      </div>

      {/* ADD BUDGET */}
      <div className="formBox">
        <h3>Add Budget</h3>

        <input
          type="number"
          placeholder="Budget Amount"
          value={budgetAmount}
          onChange={(e) =>
            setBudgetAmount(e.target.value)
          }
        />

        <button onClick={addBudget}>
          <FaPlus />
          Add Budget
        </button>
      </div>

      {/* ADD EXPENSE */}
      <div className="formBox">
        <h3>Add Expense</h3>

        <input
          type="text"
          placeholder="Expense Name"
          value={expenseName}
          onChange={(e) =>
            setExpenseName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="">Select Category</option>
          <option value="food">Food</option>
          <option value="health">Health</option>
          <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <button onClick={addExpense}>
          <FaPlus />
          Add Expense
        </button>
      </div>

      {/* CHARTS */}
      <div className="chartContainer">
        <ExpenseChart expenses={expenses} />
        <MonthlyChart expenses={expenses} />
      </div>

      {/* TABLE */}
      <div className="tableBox">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.id}</td>
                <td>{expense.expense_name}</td>
                <td>₹{expense.amount}</td>
                <td>{expense.category}</td>
                <td>
                  {new Date(
                    expense.expense_date
                  ).toLocaleDateString("en-IN")}
                </td>
                <td>
  <button
    className="edit-btn"
    onClick={() => editExpense(expense)}
  >
    Edit
  </button>

  <button
    className="delete-btn"
    onClick={() => deleteExpense(expense.id)}
  >
    Delete
  </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;