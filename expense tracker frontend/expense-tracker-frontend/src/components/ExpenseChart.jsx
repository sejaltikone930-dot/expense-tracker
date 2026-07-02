import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({ expenses = [] }) {
  const categories = {};

  expenses.forEach((expense) => {
    const cat = expense.category || "Other";
    categories[cat] =
      (categories[cat] || 0) +
      Number(expense.amount);
  });

  const data = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories),
        backgroundColor: [
          "#3d5afe",
          "#ff9f43",
          "#28a745",
          "#f8b4b4",
          "#9c27b0",
          "#00bcd4",
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="chartCard">
      <h3>Expense Chart</h3>

      <Doughnut
        data={data}
        options={{
          cutout: "60%",
          responsive: true,
          plugins: {
            legend: {
              position: "left",
            },
          },
        }}
      />
    </div>
  );
}

export default ExpenseChart;