import express from "express";
import { getOverview,getCategoryTotals } from "../controllers/report/report.controller.js";
 
const router = express.Router();
router.get("/getoverview", getOverview);
router.get("/getCategoryTotal",getCategoryTotals);

export default router;
