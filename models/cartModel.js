import pool from '../Db/db.js';

/**
 * --CART TABLE
CREATE TABLE carts (
    cartid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customerid UUID UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (customerid) REFERENCES users(userid)
);

--CART ITEMS TABLE
CREATE TABLE cart_items (
    cart_item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cartid UUID,
    productid UUID,
    quantity INT DEFAULT 1,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (cartid) REFERENCES carts(cartid),
    FOREIGN KEY (productid) REFERENCES products(productid),

    UNIQUE (cartid, productid)
);

 */

//create a new cart for a user
export const createCartModel = async (customerid) => {
    const result = await pool.query(`INSERT INTO carts (customerid) VALUES ($1) RETURNING *`, [customerid]);
    return result.rows[0];
}

//get cart by customer id
export const getCartByCustomerIdModel = async (customerid) => {
    const result = await pool.query(`SELECT * FROM carts WHERE customerid = $1`, [customerid]);
    return result.rows[0];
}
//get cart by cart id
export const getCartByIdModel = async (cartid) => {
    const result = await pool.query(`SELECT * FROM carts WHERE cartid = $1`, [cartid]);
    return result.rows[0];
}
//add item to cart
export const addItemToCartModel = async (cartid, productid, quantity) => {
    const result = await pool.query(`INSERT INTO cart_items (cartid, productid, quantity) VALUES ($1, $2, $3) RETURNING *`, [cartid, productid, quantity]);
    return result.rows[0];
}

//get cart items by cart id
export const getCartItemsByCartIdModel = async (cartid) => {
    const result = await pool.query(`SELECT * FROM cart_items WHERE cartid = $1`, [cartid]);
    return result.rows;
}

//update cart item quantity
export const updateCartItemQuantityModel = async (cartid, productid, quantity) => {
    const result = await pool.query(`UPDATE cart_items SET quantity = $1 WHERE cartid = $2 AND productid = $3 RETURNING *`, [quantity, cartid, productid]);
    return result.rows[0];
}

//remove item from cart
export const removeItemFromCartModel = async (cartid, productid) => {
    const result = await pool.query(`DELETE FROM cart_items WHERE cartid = $1 AND productid = $2 RETURNING *`, [cartid, productid]);
    return result.rows[0];
}

//clear cart
export const clearCartModel = async (cartid) => {
    const result = await pool.query(`DELETE FROM cart_items WHERE cartid = $1 RETURNING *`, [cartid]);
    return result.rows;
}

