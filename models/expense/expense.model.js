import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  merchant: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  totalAmount: {
    type: String,
    required: true,
  },
});

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;
