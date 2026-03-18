const db = require("../config/db");
const ExcelJS = require("exceljs");

// ✅ GET ALL TRANSACTIONS
const getTransactions = (req, res) => {
  const sql = `
    SELECT t.*, b.name AS branch_name
    FROM transactions t
    JOIN branches b ON t.branch_id = b.id
    ORDER BY t.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ✅ ADD TRANSACTION
const addTransaction = (req, res) => {
  const { branch_id, type, category, amount, description, date } = req.body;

  const sql = `
    INSERT INTO transactions 
    (branch_id, type, category, amount, description, date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [branch_id, type, category, amount, description, date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Transaction added successfully" });
    }
  );
};

// ✅ FILTER TRANSACTIONS
const getFilteredTransactions = (req, res) => {
  const { branch_id, from, to } = req.query;

  let sql = `
    SELECT t.*, b.name AS branch_name
    FROM transactions t
    JOIN branches b ON t.branch_id = b.id
    WHERE 1=1
  `;

  let params = [];

  if (branch_id) {
    sql += " AND t.branch_id = ?";
    params.push(branch_id);
  }

  if (from && to) {
    sql += " AND t.date BETWEEN ? AND ?";
    params.push(from, to);
  }

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ✅ EXPORT TO EXCEL
const exportExcel = async (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Transactions");

  sheet.columns = [
    { header: "Branch", key: "branch_name", width: 20 },
    { header: "Type", key: "type", width: 15 },
    { header: "Category", key: "category", width: 20 },
    { header: "Amount", key: "amount", width: 15 },
    { header: "Date", key: "date", width: 20 }
  ];

  const sql = `
    SELECT t.*, b.name AS branch_name
    FROM transactions t
    JOIN branches b ON t.branch_id = b.id
  `;

  db.query(sql, async (err, result) => {
    if (err) return res.status(500).json(err);

    result.forEach((row) => {
      sheet.addRow(row);
    });

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=transactions.xlsx"
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    await workbook.xlsx.write(res);
    res.end();
  });
};

module.exports = {
  getTransactions,
  addTransaction,
  getFilteredTransactions,
  exportExcel
};