import express from "express"
import {
    createCart,
    addItemToCart,
    updateCartItems,
    removeItemFromCart,
    clearCart,
    getUserCart
} from "../Controller/cartController.js"
import { verifyToken } from "../middleware/authMiddleware.js"
const route = express.Router()

route.use(verifyToken)//Routes protection it prevents request made to these endpoints without users being loggedIn

route.post("/create", createCart);
route.post("/add-items", addItemToCart);
route.put("/update-item", updateCartItems);
route.delete("/remove-item/:cartid", removeItemFromCart);
route.delete("/clear-cart/:cartid", clearCart)
route.get("/user-cart", getUserCart)


export default route;
