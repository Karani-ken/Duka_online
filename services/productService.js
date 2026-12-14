import {
    addProductModel, getAllProductsModel,
    getProductByIdModel, updateProductModel, deleteProductModel, getProductsByUserIdModel
} from '../models/productModel.js';
import { getCategoryByIdModel } from '../models/categoryModel.js';
import { getUserProfileModel } from '../models/userModel.js';
//add product service
export const addProductService = async (productData) => {
    //field validation
    const { product_name, price, product_desc, categoryid, userid, stock } = productData;
    if (!product_name || !price || !categoryid || !userid || !stock || !product_desc) {
        throw new Error("All fields are required!!");
    }

    //check if category exists
    const category = await getCategoryByIdModel(categoryid);
    if (!category) {
        throw new Error("Category not found!!");
    }

    //check if user exists
    const user = await getUserProfileModel(userid);
    if (!user) {
        throw new Error("User not found!!");
    }
    //validate stock and price are positive integers
    if (stock < 0 || price < 0) {
        throw new Error("Stock and price must be positive integers!!");
    }
    const newProduct = {
        product_name,
        price,
        product_desc,
        categoryid,
        userid,
        stock
    }
    const result = await addProductModel(newProduct);
    return result;
}

//get all products service
export const getAllProductsService = async () => {
    const products = await getAllProductsModel();
    //check if products exist
    if (products.length === 0) {
        throw new Error("No products found!!");
    }
    return products;
}

//get product by id service
export const getProductByIdService = async (productId) => {
    const product = await getProductByIdModel(productId);
    if (!product) {
        throw new Error("Product not found!!");
    }
    return product;
}

//update product service
export const updateProductService = async (productData) => {
    //field validation
    const { productid, product_name, price, product_desc, categoryid, userid, stock } = productData;

    //check if product exists
    const product = await getProductByIdModel(productid);
    if (!product) {
        throw new Error("Product not found!!");
    }
    //check if category exists
    const category = await getCategoryByIdModel(categoryid);
    if (!category) {
        throw new Error("Category not found!!");
    }
    //check if user exists
    const user = await getUserByIdModel(userid);
    if (!user) {
        throw new Error("User not found!!");
    }
    //validate stock and price are positive integers
    if (stock < 0 || price < 0) {
        throw new Error("Stock and price must be positive integers!!");
    }
    //update products fields that have been provided, if a field is not provided, keep the old value
    const updatedProduct = {
        product_name: product_name || product.product_name,
        price: price || product.price,
        product_desc: product_desc || product.product_desc,
        categoryid: categoryid || product.categoryid,
        userid: userid || product.userid,
        stock: stock || product.stock
    }
    const result = await updateProductModel(productid, updatedProduct);
    return result;
}

//delete product service
export const deleteProductService = async (productId) => {
    //field validation
    if (!productId) {
        throw new Error("Product id is required!!");
    }
    //check if product exists
    const product = await getProductByIdModel(productId);
    if (!product) {
        throw new Error("Product not found!!");
    }
    const result = await deleteProductModel(productId);
    return result;
}

//get products by user id service
export const getProductsByUserIdService = async (userId) => {
    //field validation
    if (!userId) {
        throw new Error("User id is required!!");
    }
    //check if user exists
    const user = await getUserByIdModel(userId);
    if (!user) {
        throw new Error("User not found!!");
    }
    const result = await getProductsByUserIdModel(userId);

    //check if products exist
    if (result.length === 0) {
        throw new Error("No products found for this user!!");
    }
    return result;
}