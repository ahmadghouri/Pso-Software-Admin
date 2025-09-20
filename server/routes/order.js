import express from "express";
import {
  createOrder,
  getAllOrder,
  getDailySalesChart,
  getSingleOrder,
} from "../controllers/order.controllers.js";
import { protect } from "../middlewares/auth.middleware.js";

const orderRoutes = express.Router();

orderRoutes.post("/create", protect, createOrder);
orderRoutes.get("/", protect, getAllOrder);
orderRoutes.get("/single/:id", getSingleOrder);
orderRoutes.get("/chart", protect, getDailySalesChart);

export default orderRoutes;
