import {
    createCartModel,
    getCartByCustomerIdModel,
    getCartByIdModel,
    updateCartItemsQuantityModel,
    removeItemFromCartModel,
    clearCartModel,
    addItemToCartModel,
    getCartItemsModel
} from "../models/cartModel.js";

//creating cart
export const createCartService = async (customerId) => {
    if (!customerId) {
        throw new Error("Customer ID is required!!");
    }

    //check if customer has an existing cart
    const cart = await getCartByCustomerIdModel(customerId)
   
    if (cart) {
        throw new Error("Cart already exists")
    }

    return await createCartModel(customerId)
}


export const addItemToCartService = async (userid, productid, quantity) => {
    if (!userid || !productid || !quantity) {
        throw new Error("User id, product id and quantity are required!")
    }
    //get product and check if the stock < quantity
    //get the customer cart
    let cart = await getCartByCustomerIdModel(userid);
    if (!cart) {
        cart = await createCartModel(userid)
        return cart;
    }

    //add item to cart
    const result = await addItemToCartModel(cart.cartid, productid, quantity)
    return result;
}

//update cart Quantity
export const updateCartQuantityService = async (cartid, productid, quantity) => {
    if (!cartid || !productid || !quantity) {
        throw new Error("Cart Id, product Id and Quantity are required!!")
    }

    //cart exist
    const cart = await getCartByIdModel(cartid);
    if (!cart) {
        throw new Error("Cart does not found")
    }

    //update the cart quantity
    const result = await updateCartItemsQuantityModel(cartid, productid, quantity);
    return result;
}

//remove from cart
export const removeItemFromCartService = async (cartid, productid) => {
    if (!cartid || !productid) {
        throw new Error("Cart Id and Product Id are required!")
    }

    const result = await removeItemFromCartModel(cartid, productid);
    return result;
}

//clear cart service
export const clearCartService = async (cartid) => {
    if (!cartid) {
        throw new Error("cart id is required!!")
    }

    //clear the cart
    const result = await clearCartModel(cartid);
    return result;
}

//get a user cart
export const getCartByUserIdService = async (customerId) => {
    //if the id is provided
    if (!customerId) {
        throw new Error("Customer Id is required!!");
    }

    //get cart by userid
    const cart = await getCartByCustomerIdModel(customerId);

    if (!cart) {
        throw new Error("Cart not found for this user!!")
    }

    //get the cart items
    const cartItems = await getCartItemsModel(cart.cartid);

    return [cart, cartItems]
}




