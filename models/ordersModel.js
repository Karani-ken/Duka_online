import pool from "../Db/db.js";

//creating an order
export const createOrderModel = async (customerid, order_totals, order_status = "pending") => {
    const result = await pool.query(`INSERT INTO orders (customerid, order_status, order_totals)
        VALUES($1, $2, $3) RETURNING *`, [customerid, order_status, order_totals])
    return result.rows[0];
}
//adding order items
export const addOrderItemModel = async (orderid, productid) => {
    const result = await pool.query(`INSERT INTO order_items (orderid, productid)
    VALUES($1, $2) RETURNING *`, [orderid, productid]);

    return result.rows[0]
}
//get all orders
export const getAllOrdersModel = async () => {
    const result = await pool.query(`SELECT * FROM orders`);
    return result.rows
}
//get all customer orders by customer id
export const getCustomerOrdersModel = async (customerid) => {
    const result = await pool.query(`SELECT * FROM orders WHERE customerid = $1`, [customerid]);

    return result.rows;
}

//get order Items by order id
export const getOrderItemsModel = async (orderid) => {
    const result = await pool.query(`SELECT * FROM order_items WHERE orderid = $1`, [orderid])
    return result.rows
}

//update the order status


//get a single order by order id