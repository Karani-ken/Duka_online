import {
    getAllUsersModel,
    getUsersByRoleModel,
    getUserProfileModel,
    addUserModel,
    updateUserModel,
    deleteUserModel,
    getUserByEmailModel,
    saveResetTokenModel,
    getUserByResetTokenModel,
    updatePasswordModel
} from "../models/userModel.js";
import { sendEmail } from "./emailService.js";
import crypto from "crypto"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex")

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
    //send a welcome email
    //subject
    const subject = "Welcome to Duka Online";
    const message = `Hello ${fullname},\n\nWelcome to Duka Online! We're thrilled to have you on board.
     Your account has been successfully created.\n\nIf you have any questions or need assistance, feel free to reach out to our support team.\n\nThank you for choosing Duka Online!\n\nBest regards,\nThe Duka Online Team`
     await sendEmail(email, subject, message)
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

//forget password
export const forgotPasswordService = async ({ email }) => {
    if (!email) {
        throw new Error("Email is required")
    }

    //get the user
    const user = await getUserByEmailModel(email)

    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString("hex") //generating the reset token
    const expires = new Date(Date.now() + 15 * 60 * 1000) // the token will be valid for only 15 minutes
    console.log(expires)
    console.log(resetToken) //show the actual token
    //hash the token before storing in the DB
    const hashedToken = hashToken(resetToken)
    console.log(hashedToken) //show the hashed/encrypted token

    //save to DB
    await saveResetTokenModel(user.userid, hashedToken, expires)

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    //SEND THE LINK VIA EMAIL => IMPLEMENT IN A LATER SESSION
    console.log(resetToken)
    return resetUrl
}

export const resetUserPasswordService = async ({ token }, { password }) => {
    if (!password) {
        throw new Error("Password is required")
    }
    console.log(token)
    //hash the token before getting the user
    const hashedToken = hashToken(token)
    //get the user by reset token
    const user = await getUserByResetTokenModel(hashedToken);

    if (!user) {
        throw new Error("Reset token is invalid or expired")
    }

    //hashpassword
    const hashedPassword = await bcrypt.hash(password, 12)

    //update password 
    await updatePasswordModel(user.userid, hashedPassword);
}