const express = require("express");
const router = express.Router();

const {
  getExpenses,
  addExpenses,
  deleteExpense,
  updateExpenses,
} = require("../controllers/expenseController");

router.get("/", getExpenses);
router.post("/", addExpenses);
router.delete("/:id", deleteExpense);
router.put("/:id", updateExpenses);

module.exports = router;
