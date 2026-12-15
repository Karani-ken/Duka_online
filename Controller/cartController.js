import {
    createCartService,
    addItemToCartService,
    updateCartQuantityService,
    removeItemFromCartService,
    clearCartService,
    getCartByUserIdService
} from "../services/cartService.js";

//create cart
export const createCart = async (req, res) => {

    try {
        const customerid = req.user.id;
        const result = await createCartService(customerid)
        return res.status(201).
            json({ "Message": "cart created successfull", "cart": result })
    } catch (error) {
        console.log(error)
        return res.status(400).
            json({ "message": "An error occured", "error": error.message })
    }
}

export const addItemToCart = async (req, res) => {
    try {
        const userid = req.user.id;
        const { productid, quantity } = req.body;

        const result = await addItemToCartService(userid, productid, quantity);
        return res.status(201).
            json({ "Message": "Item added to cart successfull", "cart": result })
    } catch (error) {
        return res.status(400).
            json({ "message": "An error occured", "error": error.message })
    }
}

export const updateCartItems = async (req, res) => {
    try {
        const { cartid } = req.params
        const { productid, quantity } = req.body;

        const result = await updateCartQuantityService(cartid, productid, quantity);
        return res.status(200).
            json({ "Message": "Item quantity updated successfull", "item": result })
    } catch (error) {
        return res.status(400).
            json({ "message": "An error occured", "error": error.message })
    }
}

export const removeItemFromCart = async (req, res) => {
    try {
        const { cartid } = req.params
        const { productid } = req.body
        const result = await removeItemFromCartService(cartid, productid)
        return res.status(200).
            json({ "Message": "Item remove from cart successfull", "item": result })
    } catch (error) {
        return res.status(400).
            json({ "message": "An error occured", "error": error.message })
    }
}

export const clearCart = async (req, res) => {
    try {
        const { cartid } = req.params
        const result = await clearCartService(cartid);
        return res.status(200).
            json({ "Message": "Cart cleared successfully", "result": result })
    } catch (error) {
        return res.status(400).
            json({ "message": "An error occured", "error": error.message })
    }
}

export const getUserCart = async (req, res) => {
    try {
        const customerid = req.user.id
        const result = await getCartByUserIdService(customerid);
        return res.status(200).
            json({ "Message": "Cart retrived successfully", "cart": result })
    } catch (error) {
        return res.status(400).
            json({ "message": "An error occured", "error": error.message })
    }
}