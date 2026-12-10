import transporter from "../config/email.js";

export const sendEmail = async (to, subject, message) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: to,
        subject: subject,
        text: message
    }

    const response = await transporter.sendEmail(mailOptions);

    return response;
}