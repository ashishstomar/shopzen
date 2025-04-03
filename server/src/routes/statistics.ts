import { Router } from "express";
import {
  getBarChart,
  getDashboardStats,
  getPieChart,
} from "../controllers/statistics";
import { forAdmin } from "../middlewares/auth";

const app = Router();

//route- /api/v1/dashboard/stats
app.get("/stats", forAdmin, getDashboardStats);

//route- /api/v1/dashboard/pie
app.get("/pie", forAdmin, getPieChart);

//route- /api/v1/dashboard/bar
app.get("/bar", forAdmin, getBarChart);

export default app;
