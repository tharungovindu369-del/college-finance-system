const express = require("express");
const router = express.Router();

const salaryController = require("../controllers/salaryController");

router.get("/", salaryController.getSalaries);
router.post("/", salaryController.addSalary);

module.exports = router;