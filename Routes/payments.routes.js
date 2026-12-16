import express from "express"
import {
    initiateStkPush,
    mpesaCallback
} from "../Controller/PaymentController.js"

const route = express.Router();

//endpoints
route.post("/stkpush", initiateStkPush)
route.post("/callback", mpesaCallback)

export default route
