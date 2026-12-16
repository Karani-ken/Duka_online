import pool from "../Db/db.js";

/**CREATE TABLE products(
productid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
product_name VARCHAR(255) NOT NULL,
price int,
product_desc TEXT,
categoryid UUID,
userid UUID,
stock INT,

FOREIGN KEY (categoryid) REFERENCES categories(categoryid),
FOREIGN KEY (userid) REFERENCES users(userid)
); */

//new product
export const addProductModel = async (productData) => {
    const result = await pool.query(`INSERT INTO products (product_name, price, product_desc, categoryid, userid, stock)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`, [productData.product_name, productData.price,
    productData.product_desc, productData.categoryid, productData.userid, productData.stock]);
    return result.rows[0];
};

//get all products
export const getAllProductsModel = async () => {
    const result = await pool.query(`SELECT * FROM products`);
    return result.rows;
}

//get one product by id
export const getProductByIdModel = async (productId) => {
    const result = await pool.query(`SELECT * FROM products WHERE productid = $1`, [productId]);
    return result.rows[0];
}

//filter products by category
export const filterProductsByCategoryModel = async (categoryId) => {
    const result = await pool.query(`SELECT * FROM products WHERE categoryid = $1`, [categoryId]);
    return result.rows;
}

//update product
export const updateProductModel = async (productData) => {
    const result = await pool.query(`UPDATE products SET product_name = $1, price = $2, product_desc = $3, 
        categoryid = $4, userid = $5, stock = $6 WHERE productid = $7 RETURNING *`, [productData.product_name, productData.price,
    productData.product_desc, productData.categoryid, productData.userid, productData.stock, productData.productid]);
    return result.rows[0];
}

//delete product
export const deleteProductModel = async (productId) => {
    const result = await pool.query(`DELETE FROM products WHERE productid = $1 RETURNING *`, [productId]);
    return result.rows[0];
}

//get products by user id
export const getProductsByUserIdModel = async (userId) => {
    const result = await pool.query(`SELECT * FROM products WHERE userid = $1`, [userId]);
    return result.rows;
}

<<<<<<< HEAD
//reduce stock after an order is placed
//the stock >= $1 check makes this atomic: two orders racing for the last item
//cannot both succeed, and stock can never go negative
export const decrementProductStockModel = async (productId, quantity) => {
    const result = await pool.query(`UPDATE products SET stock = stock - $1
        WHERE productid = $2 AND stock >= $1 RETURNING *`, [quantity, productId]);
    return result.rows[0];
}
=======
//reduce the stock after an order is places
//the stock >= quantity 
export const decrementProductStock = async (productId, quantity) => {
    const result = await pool.query(`UPDATE products SET stock = stock - $1 WHERE
         productid = $2 AND stock >= $1 RETURNING *`, [quantity, productId])
    return result.rows[0]
}


>>>>>>> 9497c23de129badcf98be5aa2bada4fd994c1b24
