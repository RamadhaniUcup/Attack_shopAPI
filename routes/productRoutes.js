import express from "express";
// Urutan: import { fungsi } from "path"
import { getProducts, deleteProduct, createProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.delete("/:id", deleteProduct); // 
router.post("/", createProduct);

export default router;