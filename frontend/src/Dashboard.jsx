import { useEffect, useState } from "react";
import axios from "axios";
import Charts from "./Charts";

function Dashboard({ setLoggedIn }) {
  const [summary, setSummary] = useState({});
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/dashboard/summary")
      .then(res => setSummary(res.data));

    axios.get("http://localhost:5000/transactions")
      .then(res => setTransactions(res.data));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial", background: "#eef2f7" }}>
      
      {/* Navbar */}
      <div style={navbar}>
        <h2>Finance System</h2>
        <button onClick={() => {
          localStorage.removeItem("token");
          setLoggedIn(false);
        }}>Logout</button>
      </div>

      {/* Cards */}
      <div style={cardContainer}>
        <div style={card("green")}>
          <h3>Income</h3>
          <p>₹{summary.total_income || 0}</p>
        </div>

        <div style={card("red")}>
          <h3>Expense</h3>
          <p>₹{summary.total_expense || 0}</p>
        </div>

        <div style={card("blue")}>
          <h3>Balance</h3>
          <p>₹{summary.balance || 0}</p>
        </div>
      </div>

      {/* Chart */}
      <Charts />

      {/* Table */}
      <div style={box}>
        <h2>Transactions</h2>
        <table style={table}>
          <thead>
            <tr>
              <th>Branch</th>
              <th>Category</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.branch_name}</td>
                <td>{t.category}</td>
                <td>₹{t.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Export Button */}
      <a href="http://localhost:5000/transactions/export">
        <button style={{ marginTop: "20px" }}>Download Excel</button>
      </a>
    </div>
  );
}

// styles
const navbar = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px"
};

const cardContainer = {
  display: "flex",
  gap: "20px"
};

const card = (color) => ({
  flex: 1,
  background: color,
  color: "white",
  padding: "20px",
  borderRadius: "10px"
});

const box = {
  background: "white",
  padding: "20px",
  marginTop: "20px",
  borderRadius: "10px"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

export default Dashboard;