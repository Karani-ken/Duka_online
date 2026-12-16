import {
    initiateStkPushService,
    handleMpesaCallbackService
} from "../services/paymentService.js"

<<<<<<< HEAD
//initiate stk push
export const initiateStkPush = async (req, res) => {
    try {
        const { amount, phoneNumber, orderid } = req.body

=======

export const initiateStkPush = async (req, res) => {
    try {
        const { amount, phoneNumber, orderid } = req.body
        console.log(amount)
>>>>>>> 9497c23de129badcf98be5aa2bada4fd994c1b24
        const result = await initiateStkPushService({ amount, phoneNumber, orderid })

        return res.status(200).json({
            success: true,
            transactionId: result.checkoutRequestID,
            providerReference:
                result.merchantRequestID || result.checkoutRequestID,
            rawResponse: result.rawResponse,
        })
    } catch (error) {
        console.error("Error initiating STK push:", error.message)
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        })
    }
}

<<<<<<< HEAD
=======

>>>>>>> 9497c23de129badcf98be5aa2bada4fd994c1b24
//handle mpesa callback
export const mpesaCallback = async (req, res) => {
    try {
        await handleMpesaCallbackService(req.body)
        return res.status(200).send("Callback processed successfully")
    } catch (error) {
        console.error("Error processing M-Pesa callback:", error.message)
        return res.status(error.statusCode || 500).send(error.message)
    }
<<<<<<< HEAD
}
=======
}
>>>>>>> 9497c23de129badcf98be5aa2bada4fd994c1b24
