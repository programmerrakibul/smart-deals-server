import express from "express";
import {
  createProduct,
  deleteProductById,
  getAllProduct,
  getLatestProducts,
  getProductById,
  getProductByUserEmail,
  updateProductById,
} from "../controllers/productController.js";
import { validateToken } from "../middleware/validateToken.js";
import { verifyToken } from "../middleware/verifyToken.js";

export const productRouter = express.Router();

productRouter.get("/", getAllProduct);

productRouter.get("/latest", getLatestProducts);

productRouter.get("/user", validateToken, verifyToken, getProductByUserEmail);

productRouter.post("/", validateToken, verifyToken, createProduct);

productRouter.get("/:id", getProductById);

productRouter.put("/:id", validateToken, verifyToken, updateProductById);

productRouter.patch("/:id", validateToken, verifyToken, updateProductById);

productRouter.delete("/:id", validateToken, verifyToken, deleteProductById);
