import { createExpense ,getAllExpenses,getExpenseId} from "../../services/expense/expense.service.js";
import { getIo } from "../../utils/Socket.js";
import { sendEmail } from "../../utils/email.js";

//create expense
export const createExpenses = async (req, res) => {
  try {
    const { inAppEnabled = true, emailEnabled = false } = req.body;
    const expense = await createExpense(req.body);
    //Emit in-app notification if enabled
    if (inAppEnabled) {
      const io = getIo();
      io.emit("notification", {
        title: `New Expense Added`,
        message: `Expense "${expense.title || "Expense"}" was added.`,
        expenseId: expense._id,
      });
    }

    //Send email notification if enabled
    if (emailEnabled) {
      await sendEmail({
        to: "vimalrajsekar0702@gmail.com",
        subject: "New Expense Added",
        text: `A new expense "${expense.title || "Expense"}" was added.`,
      });
    }

    // 4️⃣ Return API response
    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//getAllExpense
export const getAllExpense = async (req, res) => {
  try {
    const pageNo = parseInt(req.query.pageNo) || 0;   
    const pageSize = parseInt(req.query.pageSize) || 10;

    const { expenses, totalPages, total } = await getAllExpenses({ pageNo, pageSize });

    res.status(200).json({
      success: true,
      data: expenses,
      pageNo,
      pageSize,
      totalPages,
      total,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};




//get Expense by ID
export const getExpenseByID = async (req, res) => {
  try {
    const { id } = req.params; 
    if (!id) {
      return res.status(400).json({ success: false, message: "Expense ID is required" });
    }

    const expense = await getExpenseId(id);
    if (!expense) {
      return res.status(404).json({ success: false, message: "Expense not found" });
    }

    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Error fetching expense: ${error.message}`,
    });
  }
};


 