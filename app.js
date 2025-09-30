import express from "express";
import cors from "cors";
import commonRoutes from "./src/routes/common.route.js";

const app = express();
app.use(express.json());

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";
app.use(cors({ origin: CLIENT_URL }));
// routes
app.use("/", commonRoutes);
app.get("/", (req, res) => {
  res.send("Backend server running successfully");
});

export default app;
