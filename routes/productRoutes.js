const express = require("express");
const router = express.Router();
const { getProducts, updateProduct, createProduct, deleteProduct } = require("../controllers/productController");




router.get("/products", getProducts);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

console.log("Product routes loaded successfully");
module.exports = router