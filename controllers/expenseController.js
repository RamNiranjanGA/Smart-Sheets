const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "../expenses.json");

function readExpenses() {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

function writeExpenses(expenses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
}

exports.getExpenses = (req, res) => {
  const expenses = readExpenses();
  res.json(expenses);
};

exports.addExpenses = (req, res) => {
  const { title, amount, category, date } = req.body;

  if (!title || !amount || !category || !date) {
    return res.status(400).json({ message: "Missing Fields" });
  }

  const expenses = readExpenses();

  const newExpense = {
    id: Date.now().toString(),
    title,
    amount,
    category,
    date,
  };

  expenses.push(newExpense);
  writeExpenses(expenses);

  res.status(200).json(newExpense);
};

exports.deleteExpense = (req, res) => {
  const { id } = req.params;

  const expenses = readExpenses();

  const updatedExpenses = expenses.filter((expenses) => expenses.id !== id);

  writeExpenses(updatedExpenses);

  res.json({ message: "Expense Deleted" });
};

exports.updateExpenses = (req, res) => {
  const { id } = req.params;
  const { title, amount, category, date } = req.body;

  const expenses = readExpenses();

  const index = expenses.findIndex((expenses) => expenses.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Expenses not found" });
  }

  expenses[index] = {
    ...expenses[index],
    title,
    amount,
    category,
    date,
  };

  writeExpenses(expenses);

  res.json(expenses[index]);
};
