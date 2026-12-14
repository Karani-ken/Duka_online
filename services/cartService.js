import {
    createCartModel,
    getCartByCustomerIdModel,
    getCartItemsByCartIdModel,
    getCartByIdModel,
    updateCartItemQuantityModel,
    clearCartModel
} from '../models/cartModel.js';

//create cart service
export const createCartService = async (customerid) => {
    //check if customerid is provided
    if (!customerid) {
        throw new Error("Customer ID is required!!");
    }
    //check if customer exists
    const customer = await getCartByCustomerIdModel(customerid);
    if (!customer) {
        throw new Error("Customer not found!!");
    }
    //check if cart already exists for the user
    const existingCart = await getCartByUserIdModel(customerid);
    if (existingCart) {
        throw new Error("Cart already exists for this user!!");
    }
    return await createCartModel(customerid);
}
//get cart by user id service and its items
export const getCartByUserIdService = async (customerid) => {
    //check if customerid is provided
    if (!customerid) {
        throw new Error("Customer ID is required!!");
    }

    //get cart by user id
    const cart = await getCartByUserIdModel(customerid);
    if (!cart) {
        throw new Error("Cart not found for this user!!");
    }
    //get cart items by cart id
    const cartItems = await getCartItemsByCartIdModel(cart.cartid);
    return { cart, cartItems };
}

//add item to cart service
export const addItemToCartService = async (userid, productid, quantity) => {
    //check if cartid, productid and quantity are provided
    if (!userid || !productid || !quantity) {
        throw new Error("User ID, Product ID and Quantity are required!!");
    }
    //check if cart exists for the user ? if not create a new cart for the user
    const cart = await getCartByUserIdModel(userid);
    if (!cart) {
        await createCartModel(userid);
    }
    //add item to cart
    const result = await addItemToCartModel(cart.cartid, productid, quantity);
    return result;
}
//update cart item quantity service
export const updateCartItemQuantityService = async (cartid, productid, quantity) => {
    //check if cartid, productid and quantity are provided
    if (!cartid || !productid || !quantity) {
        throw new Error("Cart ID, Product ID and Quantity are required!!");
    }
    //check if cart exists for the user
    const cart = await getCartByIdModel(cartid);
    if (!cart) {
        throw new Error("Cart not found!!");
    }
    //update item quantity in cart
    const result = await updateCartItemQuantityModel(cartid, productid, quantity);
    return result;
}

//remove item from cart service
export const removeItemFromCartService = async (cartid, productid) => {
    //check if cartid and productid are provided
    if (!cartid || !productid) {
        throw new Error("Cart ID and Product ID are required!!");
    }
    //check if cart exists for the user
    const cart = await getCartByIdModel(cartid);
    if (!cart) {
        throw new Error("Cart not found!!");
    }
    //remove item from cart
    const result = await removeItemFromCartModel(cartid, productid);
    return result;
}

//clear cart service
export const clearCartService = async (cartid) => {
    //check if cartid is provided   
    if (!cartid) {
        throw new Error("Cart ID is required!!");
    }
    //check if cart exists for the user
    const cart = await getCartByIdModel(cartid);
    if (!cart) {
        throw new Error("Cart not found!!");
    }
    //clear cart
    const result = await clearCartModel(cartid);
    return result;
}