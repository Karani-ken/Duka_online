import express from "express";
import { addCategory, 
    getAllCategories,
    getCategoryByName,
    getCategoryById,
    getMainCategories,
    getSubCategories,
    deleteCategory,
    updateCategory
 } from "../Controller/categoryController.js";

 

const route = express.Router();

//add category
route.post("/add", addCategory)

//get all categories
route.get("/all", getAllCategories)

//get category by name
route.get("/getbyname/:name", getCategoryByName)

//get category by id
route.get("/getbyid/:id", getCategoryById)

//get main categories
route.get("/main", getMainCategories)

//get sub categories
route.get("/sub/:mainCategoryId", getSubCategories)

//delete category
route.delete("/delete/:id", deleteCategory)

//update category
route.put("/update/:id", updateCategory)

export default route;


