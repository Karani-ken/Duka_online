import pool from "../Db/db.js";



//create a new order for a user
export const createOrderModel = async (customerid, order_totals, order_status = "pending") => {
    const result = await pool.query(`INSERT INTO orders (customerid, order_status, order_totals) VALUES ($1, $2, $3) RETURNING *`, [customerid, order_status, order_totals]);
    return result.rows[0];
}

//add order item to order
export const addOrderItemModel = async (orderid, productid) => {
    const result = await pool.query(`INSERT INTO order_items (orderid, productid) VALUES ($1, $2) RETURNING *`, [orderid, productid]);
    return result.rows[0];
}

//get order by customer id with items
export const getOrderByCustomerIdModel = async (customerid) => {
    const result = await pool.query(`SELECT o.orderid, o.customerid, o.order_status, 
    o.order_totals, json_agg(json_build_object('order_item_id', oi.order_item_id, 'productid', oi.productid)) AS order_items
    FROM orders o
    LEFT JOIN order_items oi ON o.orderid = oi.orderid
    WHERE o.customerid = $1
    GROUP BY o.orderid`, [customerid]);
    return result.rows;
}
//get order by order id with items
export const getOrderByOrderIdModel = async (orderid) => {
    const result = await pool.query(`SELECT o.orderid, o.customerid, o.order_status,
    o.order_totals, json_agg(json_build_object('order_item_id', oi.order_item_id, 'productid', oi.productid)) AS order_items
    FROM orders o
    LEFT JOIN order_items oi ON o.orderid = oi.orderid
    WHERE o.orderid = $1
    GROUP BY o.orderid`, [orderid]);
    return result.rows[0];
}

//update order status
export const updateOrderStatusModel = async (orderid, order_status) => {
    const result = await pool.query(`UPDATE orders SET order_status = $1 WHERE orderid = $2 RETURNING *`, [order_status, orderid]);
    return result.rows[0];
}

//get all orders
export const getAllOrdersModel = async () => {
    const result = await pool.query(`SELECT * FROM orders`);
    return result.rows;
}

//get order by status
export const getOrdersByStatusModel = async (order_status) => {
    const result = await pool.query(`SELECT * FROM orders WHERE order_status = $1`, [order_status]);
    return result.rows;     
}   


//get order items by order id
export const getOrderItemsByOrderIdModel = async (orderid) => {
    const result = await pool.query(`SELECT * FROM order_items WHERE orderid = $1`, [orderid]);
    return result.rows;
}

