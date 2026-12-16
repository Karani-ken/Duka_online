import express from "express"
import { createOrder, getMyOrders } from "../Controller/orderController.js"
import { verifyToken } from "../middleware/authMiddleware.js"

const route = express.Router()
route.use(verifyToken)
//place order
route.post("/place", createOrder);//user must be logged in to place order user JWT token in Postman
route.get("/my-orders", getMyOrders); //User Must be logged in Use JWT  Token in Postman

export default route