import express from "express";
import { getAllOrders, customerOrders, getOneOrder} from "../Controller/orderController.js";

const route = express.Router()

//endpoint routes
route.get("/all", getAllOrders)
route.get("/customer/:id", customerOrders)
route.get("/order/:id", getOneOrder )

export default route