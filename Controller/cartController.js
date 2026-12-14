import {
    addItemToCartService,
    createCartService,
    getCartByUserIdService,
    updateCartItemQuantityService,
    removeItemFromCartService,
    clearCartService
} from "../services/cartService.js";

//create cart
export const createCart = async (req, res) => {
    try {
        const { userid } = req.body;
        const cart = await createCartService(userid);
        return res.status(201).json({ "message": "Cart created successfully", "cart": cart });
    }
    catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "Failed to create cart", "error": error.message });
    }
}

//get cart by user id
export const getCartByUserId = async (req, res) => {
    try {
        const { userid } = req.params;
        const cart = await getCartByUserIdService(userid);
        return res.status(200).json({ "message": "Cart retrieved successfully", "cart": cart });
    }
    catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "Failed to retrieve cart", "error": error.message });
    }
}

//add item to cart
export const addItemToCart = async (req, res) => {
    try {
        const { userid, productid, quantity } = req.body;
        const cartItem = await addItemToCartService(userid, productid, quantity);
        return res.status(201).json({ "message": "Item added to cart successfully", "cartItem": cartItem });
    }
    catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "Failed to add item to cart", "error": error.message });
    }
}

//update cart item quantity
export const updateCartItemQuantity = async (req, res) => {
    try {
        const { cartid, productid, quantity } = req.body;
        const updatedCartItem = await updateCartItemQuantityService(cartid, productid, quantity);
        return res.status(200).json({ "message": "Cart item quantity updated successfully", "updatedCartItem": updatedCartItem });
    }
    catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "Failed to update cart item quantity", "error": error.message });
    }
}

//remove item from cart
export const removeItemFromCart = async (req, res) => {
    try {
        const { cartid, productid } = req.body;
        const removedCartItem = await removeItemFromCartService(cartid, productid);
        return res.status(200).json({ "message": "Item removed from cart successfully", "removedCartItem": removedCartItem });
    }
    catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "Failed to remove item from cart", "error": error.message });
    }
}

//clear cart
export const clearCart = async (req, res) => {
    try {
        const { cartid } = req.body;
        const clearedCart = await clearCartService(cartid);
        return res.status(200).json({ "message": "Cart cleared successfully", "clearedCart": clearedCart });
    }
    catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "Failed to clear cart", "error": error.message });
    }
}