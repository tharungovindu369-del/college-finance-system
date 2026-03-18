import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Charts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/dashboard/monthly")
      .then(res => setData(res.data));
  }, []);

  const chartData = {
    labels: data.map(d => d.month),
    datasets: [
      {
        label: "Income",
        data: data.map(d => d.income),
        backgroundColor: "green"
      },
      {
        label: "Expense",
        data: data.map(d => d.expense),
        backgroundColor: "red"
      }
    ]
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>📊 Monthly Report</h2>
      <Bar data={chartData} />
    </div>
  );
}

export default Charts;