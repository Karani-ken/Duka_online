import axios from "axios";

export const generateTimestamp = async () => {
    const now = new Date();
    return (
        now.getFullYear().toString() +
        (now.getMonth() + 1).toString().padStart(2, "0") +
        now.getDate().toString().padStart(2, "0") +
        now.getHours().toString().padStart(2, "0") +
        now.getMinutes().toString().padStart(2, "0") +
        now.getSeconds().toString().padStart(2, "0")
    );
};

export const generatePassword = async (businessShortCode, passkey) => {
    if (!businessShortCode || !passkey) {
        throw new Error("Business shortcode and passkey are required");
    }
    const timestamp = await generateTimestamp();
    const password = Buffer.from(
        `${businessShortCode}${passkey}${timestamp}`,
    ).toString("base64");
    return { password, timestamp };
};

export const normalizeKenyanPhoneNumber = (value) => {
    const phone = String(value || '')
        .trim()
        .replace(/[\s()-]/g, '')
        .replace(/^\+/, '');

    let normalized = phone;

    if (/^0[17]\d{8}$/.test(phone)) {
        normalized = `254${phone.slice(1)}`;
    } else if (/^[17]\d{8}$/.test(phone)) {
        normalized = `254${phone}`;
    }

    if (!/^254[17]\d{8}$/.test(normalized)) {
        throw new Error(
            'Enter a valid Kenyan mobile number, such as 0712345678 or +254712345678.'
        );
    }

    return normalized;
};

const getBaseUrl = () =>
    process.env.MPESA_ENVIRONMENT === "production"
        ? "https://api.safaricom.co.ke"
        : "https://sandbox.safaricom.co.ke";

let cachedToken = null;
let tokenExpiry = null;

export const getAuthToken = async () => {
    if (cachedToken && tokenExpiry > new Date()) {
        return cachedToken;
    }

    const consumerKey = process.env.MPESA_CONSUMER_KEY;
    const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
    if (!consumerKey || !consumerSecret) {
        throw new Error("M-Pesa consumer key and secret are not configured");
    }

    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString(
        "base64",
    );

    try {
        const response = await axios.get(
            `${getBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`,
            {
                headers: {
                    Authorization: `Basic ${auth}`,
                },
            },
        );
        cachedToken = response.data.access_token;
        tokenExpiry = new Date(Date.now() + 55 * 60 * 1000); // 55 minutes

        return cachedToken;
    } catch (error) {
        throw new Error(
            `M-Pesa authentication failed: ${error.response?.data?.errorMessage || error.message}`
        );
    }
};
