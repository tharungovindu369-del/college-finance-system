const db = require("../config/db");

// Get all transactions
const getAllTransactions = (callback) => {
  db.query("SELECT * FROM transactions", callback);
};

// Add new transaction
const addTransaction = (data, callback) => {
  const sql = `
    INSERT INTO transactions 
    (branch_id, type, category, amount, description, date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      data.branch_id,
      data.type,
      data.category,
      data.amount,
      data.description,
      data.date
    ],
    callback
  );
};

module.exports = {
  getAllTransactions,
  addTransaction
};