import express from 'express';
import { createBudget,getAllBudget,updateBudget,deleteBudget} from "../controllers/budget/budget.controller.js";

const app=express();
const router=express.Router();
app.use(express.json())
router.post('/addbudget',createBudget);
router.get('/allbudget',getAllBudget);
router.put('/updatebudget/:id',updateBudget);
router.delete('/deletebudget/:id',deleteBudget)

export default router;