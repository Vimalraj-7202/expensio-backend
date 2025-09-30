import express from 'express';
import authRoute from './auth.route.js';
import expenseRoute from './expense.route.js';
import budgetRoute from './budget.route.js';
import categoryRoute from './category.route.js';
import reportRoute from './report.route.js';

const router=express.Router();
router.use('/auth',authRoute);
router.use('/',expenseRoute);
router.use('/',budgetRoute);
router.use('/',categoryRoute);
router.use('/',reportRoute);



export default router;