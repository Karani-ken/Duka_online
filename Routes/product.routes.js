import express from 'express';
import {
    addProductController,
    getAllProductsController,
    getProductByIdController,
    updateProductController,
    deleteProductController,
    getProductsByUserIdController
} from '../Controller/productController.js';
const route = express.Router();

route.get("/all-products", getAllProductsController);
route.get("/product/:id", getProductByIdController);
route.post("/add", addProductController);
route.put("/update/:id", updateProductController);
route.delete("/delete/:id", deleteProductController);
route.get("/user/:id", getProductsByUserIdController);

export default route;