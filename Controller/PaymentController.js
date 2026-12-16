import {
    initiateStkPushService,
    handleMpesaCallbackService
} from "../services/paymentService.js"


export const initiateStkPush = async (req, res) => {
    try {
        const { amount, phoneNumber, orderid } = req.body
        console.log(amount)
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


//handle mpesa callback
export const mpesaCallback = async (req, res) => {
    try {
        await handleMpesaCallbackService(req.body)
        return res.status(200).send("Callback processed successfully")
    } catch (error) {
        console.error("Error processing M-Pesa callback:", error.message)
        return res.status(error.statusCode || 500).send(error.message)
    }
}