import { addCategoryModel, 
    getAllCategoriesModel, 
    getCategoryByNameModel,
    getCategoryByIdModel,
    getMainCategoriesModel,
    getSubCategoriesModel,
    deleteCategoryModel,
    updateCategoryModel } from "../models/categoryModel.js";


export const addCategoryService = async (category) => {
    const { name, desc, isMain, mainId } = category;

    const newCategory = {
        name,
        desc,
        isMain,
        mainId
    }

    //add the category
    const result = await addCategoryModel(newCategory)

    return result
}

export const getAllCategoriesService = async () => {
    const categories = await getAllCategoriesModel();
    if(categories.length === 0){
        throw new Error("No categories found!!")
    }

    return categories;
}

export const getCategoryByNameService = async (categoryName) => {
    const category = await getCategoryByNameModel(categoryName);
    if (!category) {
        throw new Error("Category not found!!");
    }
    return category;
}

export const getCategoryByIdService = async (categoryId) => {
    const category = await getCategoryByIdModel(categoryId);
    if (!category) {    
        throw new Error("Category not found!!");
    }
    return category;
}

export const getMainCategoriesService = async () => {
    const mainCategories = await getMainCategoriesModel();
    if (mainCategories.length === 0) {
        throw new Error("No main categories found!!");
    }
    return mainCategories;
}

export const getSubCategoriesService = async (mainCategoryId) => {
    const subCategories = await getSubCategoriesModel(mainCategoryId);
    if (subCategories.length === 0) {
        throw new Error("No sub categories found!!");
    }
    return subCategories;
}

export const deleteCategoryService = async (categoryId) => {
    const deletedCategory = await deleteCategoryModel(categoryId);
    if (!deletedCategory) {
        throw new Error("Category not found!!");
    }
    return deletedCategory;
}

export const updateCategoryService = async (categoryData) => {

    //check if the category exists
    const category = await getCategoryByIdModel(categoryData.id);
    if (!category) {
        throw new Error("Category not found!!");
    }
    //update the category
    const updatedCategory = await updateCategoryModel(categoryData);
    return updatedCategory;
}