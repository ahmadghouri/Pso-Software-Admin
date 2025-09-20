import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProduct,
  getProductByID,
  getUpdateProduct,
} from "../controllers/product.controllers.js";
import { protect } from "../middlewares/auth.middleware.js";

const routesProduct = express.Router();

routesProduct.post("/create", protect, createProduct);
routesProduct.get("/get", protect, getAllProduct);
routesProduct.post("/single/:id", protect, getProductByID);
routesProduct.put("/update/:id", protect, getUpdateProduct);
routesProduct.delete("/delete/:id", protect, deleteProduct);

export default routesProduct;
