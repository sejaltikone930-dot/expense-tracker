import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function MonthlyChart({ expenses = [] }) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyData = new Array(12).fill(0);

  expenses.forEach((expense) => {
    const date = new Date(expense.expense_date);
    const month = date.getMonth();

    monthlyData[month] += Number(
      expense.amount
    );
  });

  const data = {
    labels: months,
    datasets: [
      {
        label: "Expenses",
        data: monthlyData,
        backgroundColor: "#5664ff",
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="chartCard">
      <h3>Expenses Tracker</h3>

      <Bar
        data={data}
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: false,
            },
          },
        }}
      />
    </div>
  );
}

export default MonthlyChart;