import pool from "../Db/db.js"

//create cart
export const createCartModel = async (customerid) => {
    const result = await pool.query(`INSERT INTO carts (customerid) VALUES ($1) RETURNING *`, [customerid])
    return result.rows[0]
}
//add cart items
export const addItemToCartModel = async (cartid, productid, quantity) => {
    const result = await pool.query(`INSERT INTO cart_items (cartid, productid, quantity)
         VALUES ($1, $2, $3) RETURNING *`, [cartid, productid, quantity])
    return result.rows[0]
}

//getting a customer cart by customer id
export const getCartByCustomerIdModel = async (customerid) => {
    const result = await pool.query(`SELECT * FROM carts WHERE customerid = $1`, [customerid]);

    return result.rows[0]
}

//get cart items
export const getCartItemsModel = async (cartid) => {
    const result = await pool.query(`SELECT * FROM cart_items WHERE cartid = $1`, [cartid])

    return result;
}

//get cart items as rows (used when placing an order)
export const getCartItemsByCartIdModel = async (cartid) => {
    const result = await pool.query(`SELECT * FROM cart_items WHERE cartid = $1`, [cartid])

    return result.rows;
}
//get cart by id
export const getCartByIdModel = async (cartid) => {
    const result = await pool.query(`SELECT * FROM carts WHERE cartid = $1`, [cartid]);
    return result.rows[0]
}

//update cart items
export const updateCartItemsQuantityModel = async (cartid, productid, quantity) => {
    const result = await pool.query(`UPDATE cart_items SET quantity = $1 WHERE cartid = $2 AND
         productid = $3 RETURNING *`, [quantity, cartid, productid])
    return result.rows[0]
}

//remove item from cart
export const removeItemFromCartModel = async (cartid, productid) => {
    const result = await pool.query(`DELETE FROM cart_items WHERE cartid = $1
         AND productid = $2 RETURNING *`, [cartid, productid])
    return result.rows[0]
}

//clear cart
export const clearCartModel = async (cartid) => {
    const result = await pool.query(`DELETE FROM cart_items WHERE cartid = $1 RETURNING *`, [cartid])
    return result.rows[0];
}


