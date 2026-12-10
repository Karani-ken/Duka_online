import {
    getAllUsersModel,
    getUsersByRoleModel,
    getUserProfileModel,
    addUserModel,
    updateUserModel,
    deleteUserModel,
    getUserByEmailModel
} from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt  from "jsonwebtoken";

export const addUserService = async (userData) => {
    const { username, fullname, email, password, role } = userData;
    //field validation
    if (!username || !fullname || !email || !password || !role) {
        throw new Error("All fields are required!!")
    }    
    //password hash
    const passwordhash = await bcrypt.hash(password, 12);

    //save the user in the database
    const result = await addUserModel(username, fullname, email, passwordhash, role)
    return result;
}

//login user
export const loginUserService = async (loginData) => {
    const { email, password } = loginData
    if (!email || !password) {
        throw new Error("Email and password are required!!")
    }
    //check if the user exists
    const user = await getUserByEmailModel(email);

    if (!user) {
        throw new Error("Invalid credentials")     
    }

    const passwordMatch = await bcrypt.compare(password, user.password) //return true or false

    if (!passwordMatch) {
        throw new Error("Invalid credentials")
    }

    const token = jwt.sign(
        { id: user.userid, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_AT || '1d' } // expires after 1 day
    )
    
    return token;
}

export const getAllUsersService = async () => {
    const users = await getAllUsersModel();
    if (users.length === 0) {
        return [];
    }

    return users;
}

export const getUserProfileService = async (userid) => {
    const userProfile = await getUserProfileModel(userid);

    //error handling
    if (!userProfile) {
        return "User Profile not found"
    }


    return userProfile;
}

export const getUsersByRoleService = async (role) => {
    const users = await getUsersByRoleModel(role)

    //error handling

    return users;
}

//update user service
export const updateUserService = async (userData) => {
    const { userid, newUsername, newFullname, newEmail, newPassword, newRole } = userData

    //check if the user exists
    const user = await getUserProfileModel(userid);

    if (!user) {
        throw new Error("User not found!")
    }

    const updatedUser = {
        username: newUsername ? newUsername : user.username,
        fullname: newFullname ? newFullname : user.fullname,
        email: newEmail ? newEmail : user.email,
        password: newPassword ? newPassword : user.password,
        role: newRole ? newRole : user.role
    }

    //update the user
    const result = await updateUserModel(updatedUser)


    return result;
}

//delete user service
export const deleteUserService = async (userid) => {
    //check if the user exists
    const user = await getUserProfileModel(userid)

    if (!user) {
        throw new Error("User not found!!")
    }
    const result = await deleteUserModel(userid)

    return result

}