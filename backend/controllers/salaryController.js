const db = require("../config/db");

// Add salary
const addSalary = (req, res) => {
  const { name, amount, date } = req.body;

  db.query(
    "INSERT INTO salaries (name, amount, date) VALUES (?, ?, ?)",
    [name, amount, date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Salary added" });
    }
  );
};

// Get salaries
const getSalaries = (req, res) => {
  db.query("SELECT * FROM salaries", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

module.exports = {
  addSalary,
  getSalaries
};