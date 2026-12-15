import express from "express";
import { getAllCategories, getOneCategory, getOneCategoryAndProducts, addCategory } from "../Controller/categoryController.js";

const route = express.Router();

//endpoints here
route.post("/add", addCategory)
route.get("/all", getAllCategories)
route.get("/getone/:id", getOneCategory)
route.get("/category/:id", getOneCategoryAndProducts)

export default route