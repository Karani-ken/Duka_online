import express from "express";
import {
    addItemToCart,
    getCartByUserId,
    removeItemFromCart,
    clearCart,
    updateCartItemQuantity
} from "../Controller/cartController.js";

const route = express.Router();

//get cart by user id
route.get("/get/:userid", getCartByUserId)
route.post("/add", addItemToCart)
route.put("/update", updateCartItemQuantity)
route.delete("/remove", removeItemFromCart)
route.delete("/clear/:cartid", clearCart)

export default route;