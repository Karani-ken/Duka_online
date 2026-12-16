import pool from "../Db/db.js";

//insert the payment
export const createPaymentModel = async (amount, orderid, phone_number, reference = null, status = "pending", checkoutRequestID = null) => {
    const result = await pool.query(`INSERT INTO mpesa_payments (amount, orderid, phone_number, reference, status, checkoutrequestid)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [amount, orderid, phone_number, reference, status, checkoutRequestID]);
    return result.rows[0];
}
//update payment status
export const updatePaymentStatusModel = async (payment_id, status) => {
    const result = await pool.query(`UPDATE mpesa_payments SET status = $1, updated_at = now()
         WHERE payment_id = $2 RETURNING *`, [status, payment_id]);
    return result.rows[0];
}

//get the payment by id
export const getPaymentByIdModel = async (payment_id) => {
    const result = await pool.query(`SELECT * FROM mpesa_payments WHERE payment_id = $1`, [payment_id]);
    return result.rows[0];
}
//get payment by order id
export const getPaymentByOrderIdModel = async (orderid) => {
    const result = await pool.query(`SELECT * FROM mpesa_payments WHERE orderid = $1`, [orderid]);
    return result.rows;
}
//get payment by checkout requestId
export const getPaymentByCheckoutRequestIdModel = async (checkoutRequestID) => {
    const result = await pool.query(`SELECT * FROM mpesa_payments WHERE checkoutrequestid = $1`, [checkoutRequestID]);
    return result.rows[0];
}
//update payment details
export const updatePaymentModel = async (payment_id, reference, checkoutRequestID, status) => {
    const result = await pool.query(`UPDATE mpesa_payments SET reference = $1, checkoutrequestid = $2,
         status = $3, updated_at = now() WHERE payment_id = $4 RETURNING *`,
        [reference, checkoutRequestID, status, payment_id]);
    return result.rows[0];
}