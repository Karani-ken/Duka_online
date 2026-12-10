import {
    getAllUsersService,
    getUserProfileService,
    getUsersByRoleService,
    addUserService,
    updateUserService,
    deleteUserService,
    loginUserService,
    forgotPasswordService,
    resetUserPasswordService
} from "../services/userService.js";

//add new user
export const addUser = async (req, res) => {
    try {
        const result = await addUserService(req.body);
        console.log(result)
        return res.status(201).json({
            "message": "User was added successfully!!",
            "user": result
        })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "failed to add user", "error": error })
    }

}
//login 
export const loginUser = async (req, res) => {
    try {
        const result = await loginUserService(req.body)
        return res.status(200).json({ "message": "Login successfull", "token": result })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "Login failed", "error": error.message })
    }
}
//get all users
export const getAllUsers = async (req, res) => {
    try {
        const allUsers = await getAllUsersService()
        return res.status(200).json({ "message": "Success", "users": allUsers })
    } catch (error) {
        return res.status(400).json({ "error": `An error occured ${error.message}` })
    }

}

//get user profile
export const getUserProfile = async (req, res) => {
    try {
        //user id
        const { id } = req.params
        const userProfile = await getUserProfileService(id)
        return res.status(200).json({ "message": "success", "profile": userProfile })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "Failed", "error": error })
    }

}

//get user by role
export const getUsersByRole = async (req, res) => {

    try {
        const { role } = req.params
        const users = await getUsersByRoleService(role);
        return res.status(200).json({ "message": "success", "users": users })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ "message": "failed", "error": error })
    }
}

//update a user
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params
        const userData = {
            userid: id,
            ...req.body
        }

        const result = await updateUserService(userData)
        return res.status(200).json({ "message": "user updated successfully", "updated user": result })
    } catch (error) {

    }

}


//delete a user
export const deleteUser = async (req, res) => {
    try {
        //user from the request params
        const userId = req.params.id
        const result = await deleteUserService(userId)

        return res.status(200).json({
            "message": "user deleted successfully",
            "deletedUser": result
        })
    } catch (error) {
        console.log(error)
        res.status(400).json({ "message": "an error occured", "error": error })
    }


}

//forget password
export const forgotPassword = async (req, res) => {
    try {
        const resetUrl = await forgotPasswordService(req.body)

        return res.status(200).json({ "message": "reset url was generated", "reset_url": resetUrl })

    } catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "an error occured", "error": error })
    }
}


//reset password
export const resetPassword = async (req, res) => {
    try {
        const token = req.params;
        await resetUserPasswordService(token, req.body);

        return res.status(201).json({ "message": "Password reset was successful" })
    } catch (error) {
        console.log(error);
        return res.status(400).json({ "message": "an error occured", "error": error })
    }
}