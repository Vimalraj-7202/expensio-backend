import Expense from "../../models/expense/expense.model.js";

// Create a new expense
export const createExpense = async (payload) => {
  const { date, merchant, description, category, totalAmount } = payload;
  if (!date || !merchant || !category || !totalAmount) {
    throw new Error("Missing required fields");
  }
  const newExpense = await Expense.create({
    date,
    merchant,
    description,
    category,
    totalAmount,
  });

  return newExpense;
};

// Get all expenses
export const getAllExpenses = async ({ pageNo = 0, pageSize = 10 } = {}) => {
  const skip = pageNo * pageSize;

  const expenses = await Expense.find()
    .sort({ date: -1 }) // latest first
    .skip(skip)
    .limit(pageSize);

  const total = await Expense.countDocuments();

  return {
    expenses,
    pageNo,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
    total,
  };
};




//GetById
export const getExpenseId=async(id)=>{
  try{
    const expense=await Expense.findById(id)
    if(!expense){
      throw new Error('Error in fetching data')
    }
    return expense;
  }catch(error){
  throw new Error(`Error in fetching:${error.message}`)
  }

} 