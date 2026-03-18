const express = require("express");
const cors = require("cors");

const branchRoutes = require("./routes/branchRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const salaryRoutes = require("./routes/salaryRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

app.use("/branches", branchRoutes);
app.use("/transactions", transactionRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/salary", salaryRoutes);
app.use("/auth", authRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));