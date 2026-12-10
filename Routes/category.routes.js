import express from "express";
import { addCategoryController, 
    getAllCategoriesController,
    getCategoryByNameController,
    getCategoryByIdController,
    getMainCategoriesController,
    getSubCategoriesController,
    deleteCategoryController,
    updateCategoryController
 } from "../Controller/categoryController.js";

 

const route = express.Router();

//add category
route.post("/add", addCategoryController)

//get all categories
route.get("/all", getAllCategoriesController)

//get category by name
route.get("/getbyname/:name", getCategoryByNameController)

//get category by id
route.get("/getbyid/:id", getCategoryByIdController)

//get main categories
route.get("/main", getMainCategoriesController)

//get sub categories
route.get("/sub/:mainCategoryId", getSubCategoriesController)

//delete category
route.delete("/delete/:id", deleteCategoryController)

//update category
route.put("/update/:id", updateCategoryController)


