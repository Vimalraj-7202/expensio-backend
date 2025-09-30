import express from 'express';
import {createExpenses,getAllExpense,getExpenseByID} from '../controllers/expense/expense.controller.js'

const router=express.Router();
router.post('/createExpense',createExpenses);
router.get('/getAllExpenses',getAllExpense);
router.get('/expense/:id',getExpenseByID);


export default router;