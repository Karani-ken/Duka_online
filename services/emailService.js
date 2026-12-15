import transporter from "../Config/emailConfig.js";
import dotenv from 'dotenv'
dotenv.config();

export const sendEmail = async (to, subject, message) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: to,
        subject: subject,
        text: message
    }

    const response = await transporter.sendMail(mailOptions)
    return response;
}