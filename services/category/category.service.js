import Category from '../../models/budgetCategory/category.model.js';
import Expense from '../../models/expense/expense.model.js';
import Budget from '../../models/budget/budget.model.js';

//createCategory
export const createCaetegory=async(payload)=>{
    const {category,limit}=payload;
    if(!category||!limit){
        throw new Error ('missing fields required')
    }
    const newCategory=await Category.create({category,limit});
    return newCategory;
}

//updateCategory
export const updateCategory=async(id,updatedData)=>{
    try{
        return await Category.findByIdAndUpdate(id,updatedData,{new:true})
    }catch(error){
        throw new Error(`Error in updating category:${error.message}`)
    }
}

//deleteCategory
export const deleteCategory=async(id)=>{
    try{
        return await Category.findByIdAndDelete(id);
    }catch(error){
        throw new Error(`Error in deleting category:${error.message}`)
    }
}

//getAllCategory
export const getAllCategory=async()=>{
    try{
        return await Category.find({});
    }catch(error){
        throw new Error(`Error in getting all category:${error}`)
    }
}

//getAllCategory ------>Final
export const getAllCategories = async () => {
  const latestBudget = await Budget.findOne({}, {}, { sort: { year: -1, month: -1 } });
  if (!latestBudget) throw new Error("No monthly budget found");

  const month = latestBudget.month;
  const year = latestBudget.year;
  const monthlyBudget = latestBudget.amount;

  const categories = await Category.find({});
  const expenses = await Expense.find({});

  const filteredExpenses = expenses.filter(exp => {
    const expMonth = exp.date.toLocaleString("default", { month: "long" });
    const expYear = exp.date.getFullYear().toString();
    return expMonth === month && expYear === year;
  });

  const categoryData = categories.map(cat => {
    const spent = filteredExpenses
      .filter(e => e.category.toLowerCase() === cat.category.toLowerCase())
      .reduce((sum, e) => sum + e.totalAmount, 0);
    return {
      _id: cat._id,
      category: cat.category,
      limit: cat.limit,
      spent,
      remaining: cat.limit - spent
    };
  });

  const totalSpent = categoryData.reduce((sum, c) => sum + c.spent, 0);
  const monthlyRemaining = monthlyBudget - totalSpent;

  return { month, year, monthlyBudget, monthlyRemaining, categories: categoryData };
};
