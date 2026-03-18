const express = require("express");
const router = express.Router();

const transactionController = require("../controllers/transactionController");

// GET ALL
router.get("/", transactionController.getTransactions);

// ADD
router.post("/", transactionController.addTransaction);

// FILTER
router.get("/filter", transactionController.getFilteredTransactions);

// EXPORT EXCEL
router.get("/export", transactionController.exportExcel);

module.exports = router;