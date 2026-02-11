const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;
const expenseRoutes = require("./routes/expenseRoutes");
app.use(express.json());
app.use(cors({
  origin: "*"
}));

app.get("/" , (req, res) => {
  res.send("Human Sheets API running");
});

app.use("/expenses", expenseRoutes);

app.listen(PORT, () => {
  console.log(`Server running on host ${PORT}`);
});
