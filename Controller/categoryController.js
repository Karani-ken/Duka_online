
import {
    addCategoryService,
    getAllCategoriesService,
    getCategoryByNameService,
    getCategoryByIdService,
    getMainCategoriesService,
    getSubCategoriesService,
    deleteCategoryService,
    updateCategoryService
} from "../services/categoryService.js";

//add category 

export const addCategory = async (req, res) => {

    try {
        const result = await addCategoryService(req.body)

        return res.status(201).json({ "message": "category created successfully", "category": result })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "error occured!", "errro": error })
    }
}

//get all categories
export const getAllCategories = async (req, res) => {
    try {
        const categories = await getAllCategoriesService()
        return res.status(200).json(categories)

    } catch (error) {
        console.log(error)
        res.status(400).json({ "message": "An error occured!", "error": error })
    }

}

//get category by name
export const getCategoryByName = async (req, res) => {
    try {
        const { name } = req.params
        const category = await getCategoryByNameService(name)
        return res.status(200).json(category)
    }
    catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "An error occured!", "error": error })
    }
}

//get category by id
export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params
        const category = await getCategoryByIdService(id)
        return res.status(200).json(category)
    }
    catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "An error occured!", "error": error })
    }
}

///get main categories
export const getMainCategories = async (req, res) => {
    try {
        const mainCategories = await getMainCategoriesService()
        return res.status(200).json(mainCategories)
    } catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "An error occured!", "error": error })
    }
}

//get sub categories
export const getSubCategories = async (req, res) => {
    try {
        const { mainCategoryId } = req.params
        const subCategories = await getSubCategoriesService(mainCategoryId)
        return res.status(200).json(subCategories)
    }
    catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "An error occured!", "error": error })
    }
}

//delete category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params
        const deletedCategory = await deleteCategoryService(id)
        return res.status(200).json({ "message": "category deleted successfully", "category": deletedCategory })
    }
    catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "An error occured!", "error": error })
    }
}

//update category
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params
        const categoryData = {
            id,
            ...req.body
        }
        const updatedCategory = await updateCategoryService(categoryData)
        return res.status(200).json({ "message": "category updated successfully", "category": updatedCategory })
    }
    catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "An error occured!", "error": error })
    }
}
