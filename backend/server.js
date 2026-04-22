const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/expenseDB")
  .then(() => console.log("MongoDB Connected"));

/* Schema */
const ExpenseSchema = new mongoose.Schema({
  title: String,
  amount: String,
  date: { type: Date, default: Date.now }
});

const Expense = mongoose.model("Expense", ExpenseSchema);

/* LOGIN */
app.post("/login", (req, res) => {
  console.log("Login API called");
  res.json({ token: "123456" });
});

/* REGISTER */
app.post("/register", (req, res) => {
  res.json({ message: "registered" });
});

/* ADD */
app.post("/add-expense", async (req, res) => {
  const { title, amount } = req.body;

  const newExpense = new Expense({ title, amount });
  await newExpense.save();

  res.json({ message: "added" });
});

/* GET */
app.get("/expenses", async (req, res) => {
  const data = await Expense.find();
  res.json(data);
});

/* DELETE */
app.delete("/delete/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "deleted" });
});

/* UPDATE */
app.put("/update/:id", async (req, res) => {
  const { title, amount } = req.body;

  await Expense.findByIdAndUpdate(req.params.id, {
    title,
    amount,
  });

  res.json({ message: "updated" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});