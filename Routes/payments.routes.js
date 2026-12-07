import express from "express"
import {
    paymentHistory,
    getAllPayments,
    getPaymentById,
    createPayment,
    updatePayment
} from "../Controller/PaymentController.js"

const route = express.Router();

//endpoints
route.get("/all", getAllPayments)
route.get("/:id", getPaymentById)
route.get("/history/:userid", paymentHistory)
route.post("/create", createPayment)
route.put("/update/:id", updatePayment)

export default route