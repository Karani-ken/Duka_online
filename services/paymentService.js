import {
    createPaymentModel,
    updatePaymentStatusModel,
    getPaymentByIdModel,
    getPaymentByOrderIdModel,
    getPaymentByCheckoutRequestIdModel,
    updatePaymentModel
} from "../models/paymentModel.js";
import { generatePassword, normalizeKenyanPhoneNumber, generateAuthToken } from "../utils/paymentHelper.js";
import dotenv, { parse } from "dotenv"

dotenv.config()
import axios from "axios"
const businessShortCode = process.env.MPESA_BUSINESS_SHORTCODE;
const passkey = process.env.MPESA_PASSKEY;
const callbackUrl = process.env.MPESA_CALLBACK_URL;
const environment = process.env.MPESA_ENVIRONMENT || "sandbox"

const baseUrl = environment === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";

const httpError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;

    return error
}

//initiate STK push
/* export const initiateStkPushService = async ({ amount, phoneNumber, orderid = null }) => {
    console.log(amount)
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
        throw httpError("a valid amount is required.", 400)
    }
    console.log(phoneNumber)
    let phone;
    try {
        phone = normalizeKenyanPhoneNumber(phoneNumber)
    } catch (error) {
        throw httpError(error.message, 400)
    }
    console.log(phone)
    const token = await generateAuthToken();
    const { password, timestamp } = await generatePassword(businessShortCode, passkey)

    //Amount must be a whole number for STK push
    const stkAmount = Math.round(parsedAmount)

    const payload = {
        BusinessShortCode: businessShortCode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline", //CustomerBuyGoodsOnline when using a till number
        Amount: stkAmount,
        PartyA: phone, //the number that is paying
        PartyB: businessShortCode, //Till the till number is the PartyB
        phoneNumber: phone,
        CallBackURL: callbackUrl, // and endpoint for this system
        AccountReference: "DukaOnline",
        TransactionDesc: "Payment",
    }
    console.log(payload)
    let response;
    try {
        response = await axios.post(`${baseUrl}/mpesa/stkpush/v1/processrequest`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                }
            }
        );
    } catch (error) {
        //console.log(error)
        const message = error.response?.data?.errorMessage || error.message;
       // console.log(message)
        throw httpError(`Mpesa Payment Failed: ${message}`, 502)
    }

    //save transction with pending status.
    //reference stays null until the Mpesa callback provide the receipt number

    const payment = await createPaymentModel(
        parsedAmount, orderid, phone, null, "pending", response.data.CheckoutRequestID
    )

    return {
        payment,
        checkoutRequestID: response.data.CheckoutRequestID,
        merchantRequestID: response.data.MerchantRequestID,
        rawResponse: response.data,
    };


}*/



export const initiateStkPushService = async ({ amount, phoneNumber, orderid = null }) => {
    // Paybill STK Push only needs these three
    const missingConfig = Object.entries({
        MPESA_BUSINESS_SHORTCODE: businessShortCode,
        MPESA_PASSKEY: passkey,
        MPESA_CALLBACK_URL: callbackUrl,
    }).filter(([, value]) => !value).map(([key]) => key);

    if (missingConfig.length > 0) {
        throw httpError(
            `M-Pesa STK configuration is incomplete. Missing: ${missingConfig.join(", ")}`,
            500
        );
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
        throw httpError("A valid amount is required.", 400);
    }

    let phone;
    try {
        phone = normalizeKenyanPhoneNumber(phoneNumber);
    } catch (error) {
        throw httpError(error.message, 400);
    }

    const token = await generateAuthToken();
    const { password, timestamp } = await generatePassword(businessShortCode, passkey);

    // Amount must be a whole number for STK push
    const stkAmount = Math.round(parsedAmount);

    const payload = {
        BusinessShortCode: businessShortCode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: stkAmount,
        PartyA: phone,
        PartyB: businessShortCode,
        PhoneNumber: phone,
        CallBackURL: callbackUrl,
        AccountReference: "DukaOnline",
        TransactionDesc: "Payment",
    };

    let response;
    try {
        response = await axios.post(
            `${baseUrl}/mpesa/stkpush/v1/processrequest`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            },
        );
    } catch (error) {
        const message = error.response?.data?.errorMessage || error.message;
        throw httpError(`M-Pesa Payment Failed: ${message}`, 502);
    }

    if (response.data.ResponseCode !== "0") {
        throw httpError(
            `M-Pesa Payment Failed: ${response.data.ResponseDescription}`,
            502
        );
    }

    // Save transaction with pending status.
    // reference stays null until the M-Pesa callback provides the receipt number.
    const payment = await createPaymentModel(
        parsedAmount,
        orderid,
        phone,
        null,
        "pending",
        response.data.CheckoutRequestID
    );

    return {
        payment,
        checkoutRequestID: response.data.CheckoutRequestID,
        merchantRequestID: response.data.MerchantRequestID,
        rawResponse: response.data,
    };
};

//handle mpesa callback
export const handleMpesaCallbackService = async (callbackBody) => {
    const stkCallback = callbackBody?.Body?.stkCallback;
    console.log(stkCallback)
    if (!stkCallback) {
        throw httpError("Invalid callback data", 400);
    }

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = stkCallback;
    if (!CheckoutRequestID) {
        throw httpError("CheckoutRequestID is required", 400);
    }

    const payment = await getPaymentByCheckoutRequestIdModel(CheckoutRequestID);
    if (!payment) {
        throw httpError(
            `Transaction not found for CheckoutRequestID: ${CheckoutRequestID}`,
            404
        );
    }

    if (Number(ResultCode) === 0) {
        // M-Pesa receipt number (e.g. "SFA1B2C3D4"). Look it up by name rather
        // than by index, since the metadata order is not guaranteed.
        const receipt = CallbackMetadata?.Item?.find(
            (item) => item?.Name === "MpesaReceiptNumber"
        )?.Value;

        return updatePaymentModel(
            payment.payment_id,
            receipt ?? null,
            CheckoutRequestID,
            "success"
        );
    }

    // Do NOT store ResultDesc in reference – it is a non-unique human-readable
    // error string that would collide across multiple failed payments.
    // The status column already records the failure; log the reason for debugging.
    console.warn(
        `Payment failed for CheckoutRequestID ${CheckoutRequestID} (ResultCode ${ResultCode}): ${ResultDesc}`
    );
    return updatePaymentModel(
        payment.payment_id,
        null,
        CheckoutRequestID,
        "failed"
    );
};