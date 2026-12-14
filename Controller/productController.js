import {
    addProductService,
    getAllProductsService,
    getProductByIdService,
    updateProductService,
    deleteProductService,
    getProductsByUserIdService
} from '../services/productService.js';

//add product controller
export const addProductController = async (req, res) => {
    try {
        const productData = req.body;
        const result = await addProductService(productData);
        res.status(201).json({
            message: "Product added successfully!!",
            product: result
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
}

//get all products controller
export const getAllProductsController = async (req, res) => {
    try {
        const products = await getAllProductsService();
        res.status(200).json({
            message: "Products retrieved successfully!!",
            products: products
        });
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
}

//get product by id controller
export const getProductByIdController = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await getProductByIdService(productId);
        res.status(200).json({
            message: "Product retrieved successfully!!",
            product: product
        });
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
}

//update product controller
export const updateProductController = async (req, res) => {
    try {
        const productData = req.body;
        const result = await updateProductService(productData);
        res.status(200).json({
            message: "Product updated successfully!!",
            product: result
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
}

//delete product controller
export const deleteProductController = async (req, res) => {
    try {
        const productId = req.params.id;
        const result = await deleteProductService(productId);
        res.status(200).json({
            message: "Product deleted successfully!!",
            product: result
        });
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
}

//get products by user id controller
export const getProductsByUserIdController = async (req, res) => {
    try {
        const userId = req.params.id;
        const products = await getProductsByUserIdService(userId);
        res.status(200).json({
            message: "Products retrieved successfully!!",
            products: products
        });
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
}