import { getAllExpenses } from "../expense/expense.service.js";
import { getAllBudget } from "../budget/budget.service.js";

export const getOverviewData = async () => {
  const { expenses } = await getAllExpenses({ pageNo: 0, pageSize: 1000 }); 
  const budgets = await getAllBudget();

  // total amount spent
  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.totalAmount), 0);

  // average per day (last 30 days assumption)
  const averagePerDay = (totalSpent / 30).toFixed(2);

  // top category
  const categoryTotals = {};
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.totalAmount);
  });

  const topCategory = Object.keys(categoryTotals).reduce(
    (a, b) => (categoryTotals[a] > categoryTotals[b] ? a : b),
    Object.keys(categoryTotals)[0] || ""
  );

  // no of unique categories
  const uniqueCategories = [...new Set(expenses.map((e) => e.category))].length;

  // total budget
  const totalBudget = budgets.reduce((acc, b) => acc + Number(b.amount), 0);

  return {
    totalBudget,
    averagePerDay,
    topCategory,
    uniqueCategories,
    totalSpent,
  };
};

export const getCurrentMonthCategoryTotals = async () => {
  const { expenses } = await getAllExpenses({ pageNo: 0, pageSize: 1000 });

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Filter expenses for current month
  const monthlyExpenses = expenses.filter((expense) => {
    const date = new Date(expense.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  // Calculate totals per category
  const categoryTotals = monthlyExpenses.reduce((acc, expense) => {
    const amount = parseFloat(expense.totalAmount) || 0;
    acc[expense.category] = (acc[expense.category] || 0) + amount;
    return acc;
  }, {});

  // Sort categories by total descending and return as string values
  const sortedCategoryTotals = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .reduce((acc, [category, total]) => {
      acc[category] = total.toString();
      return acc;
    }, {});

  return {
    success: true,
    data: sortedCategoryTotals,
  };
};
