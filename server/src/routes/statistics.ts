import { Router } from "express";
import { getDashboardStats } from "../controllers/statistics";
import { forAdmin } from "../middlewares/auth";

const app = Router();

//route- /api/v1/dashboard/stats
app.get("/stats", forAdmin, getDashboardStats);

export default app;
