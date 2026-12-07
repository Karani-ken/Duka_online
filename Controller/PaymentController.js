import database from "../Db/database.js"
const payments = database.payments
const orders = database.orders
const users = database.users

//getting all the payments
export const getAllPayments = (req, res) => {
    return res.json(payments)
}

//getting a single payment
export const getPaymentById = (req, res) => {
    //get the payment id
    const { id } = req.params
    const payment = payments.find((p) => p.id === Number(id))

    //check if the payment was found
    if (!payment) {
        return res.status(404).json({ error: "payment not found" })
    }

    return res.status(200).json(payment)
}

//creating payment
export const createPayment = (req, res) => {
    //id, order_id, amount,payment_method, transaction_reference, status, paid_at
    const { order_id, amount, payment_method, transaction_reference, status } = req.body

    const newPayment = {
        id: payments.length + 1,
        order_id,
        amount,
        payment_method,
        transaction_reference,
        status,
        paid_at: Date.now()
    }

    //adding the new payment to the array
    payments.push(newPayment);

    return res.status(201).json({
        "message": "payment added successfully",
        "payments": payments
    })
}


//updating payment
export const updatePayment = (req, res) => {
    //payment id and status
    const { id } = req.params;
    const { status } = req.body;

    //get the payment
    const payment = payments.find((p) => p.id === Number(id))
    let newStatus = status

    //updating the status
    payment.status = newStatus

    return res.status(200).json({
        "message": "Update was successful!!",
        "payment": payment
    })
}


//get user payment history 
export const paymentHistory = (req, res) => {
    //user id 
    const { userid } = req.params
    const paymentHistory = payments.map((payment) => {
        const paidOrders = orders.filter((o) = o.id === payment.order_id);
        const userOrders = paidOrders.filter((o) => o.user_id === Number(userid))
        const user = users.find((u) => u.id === Number(userid));

        return { userOrders, user }
    })

    return {
        "paymentHistory": paymentHistory
    }

}