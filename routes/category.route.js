import { createNewCategory,updateCategory,deleteCategory, getAllCategory,getAllCategories} from "../controllers/category/category.controller.js";
import express from 'express';

const router=express.Router();
router.post('/createCategory',createNewCategory);
router.put('/updateCategory/:id',updateCategory);
router.delete('/deleteCategory/:id',deleteCategory);
router.get('/getAllCategory',getAllCategory);
router.get('/getAllCategories',getAllCategories)

export default router;