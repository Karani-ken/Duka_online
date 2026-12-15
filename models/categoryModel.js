import pool from "../Db/db.js";

//add single category
export const addCategoryModel = async (categoryData) => {
    const result = await pool.query(`INSERT INTO categories (category_name, category_desc, is_main, main_category)
     VALUES ($1) RETURNING *`, [categoryData.name, categoryData.desc,
    categoryData?.isMain, categoryData?.mainId]);

    return result.rows[0]
}

//get all categories
export const getAllCategoriesModel = async () => {
    const result = await pool.query(`SELECT * FROM categories`);

    return result.rows
}

//get on category by name
export const getCategoryByNameModel = async (categoryName) => {
    const results = await pool.query(`SELECT * FROM categories WHERE category_name = $1`, [categoryName])

    return results.rows[0]
}
//get category by id
export const getCategoryByIdModel = async (categoryId) => {
    const results = await pool.query(`SELECT * FROM categories WHERE categoryid = $1`, [categoryId])
    return results.rows[0]
}

export const getMainCategoriesModel = async () => {
    const results = await pool.query(`SELECT * FROM categories WHERE is_main = true`)
    return results.rows
}

export const getSubCategoriesModel = async (mainCategoryId) => {
    const results = await pool.query(`SELECT * FROM categories WHERE main_category = $1`, [mainCategoryId])
    return results.rows
}

//delete category
export const deleteCategoryModel = async (categoryId) => {
    const results = await pool.query(`DELETE FROM categories WHERE categoryid = $1 RETURNING *`, [categoryId])
    return results.rows[0]
}


export const updateCategoryModel = async (categoryData) => {
    const results = await pool.query(`UPDATE categories SET category_name = $1, category_desc = $2, is_main = $3, main_category = $4 WHERE categoryid = $5 RETURNING *`, [categoryData.name, categoryData.desc, categoryData?.isMain, categoryData?.mainId, categoryData.id])
    return results.rows[0]
}