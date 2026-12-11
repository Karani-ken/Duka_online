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
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

import { sendEmail } from "./emailService.js"

//hashtoken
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

    //send email to the user
    const subject = "Welcome to Duka Online";
    const message = `Hello ${fullname},\n\nWelcome to Duka Online! We're thrilled to have you on board.
     Your account has been successfully created.\n\nIf you have any questions or need assistance, feel free to reach out to our support team.\n\nThank you for choosing Duka Online!\n\nBest regards,\nThe Duka Online Team`;
    await sendEmail(email, subject, message);
    return result;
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

//login user service
export const loginUserService = async (loginData) => {
    const { email, password } = loginData

    if (!email || !password) {
        throw new Error("Email and Password are required")
    }
    //check in user exists
    const user = await getUserByEmailModel(email);
    if (!user) {
        throw new Error("Invlaid credentials")
    }
    //check if password matches
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!password) {
        throw new Error("Invlaid credentials")
    }

    const token = jwt.sign(
        { id: user.userid, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    )

    return token;
}

//forgot password
export const forgotPasswordService = async ({ email }) => {
    if (!email) {
        throw new Error("Email is required!");
    }

    //get user
    const user = await getUserByEmailModel(email);

    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString("hex"); //generates the reset token
    const expires = new Date(Date.now() * 15 * 60 * 1000) //15 minutes


    //hash the token before storing inside the db
    const hashedToken = hashToken(resetToken);
    //save to DB
    const result = await saveResetTokenModel(user.userid, hashedToken, expires)
    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    //SEND THE EMAIL WITH THE LINK TO RESET => DO THIS IN A LATER SESSION
    await sendEmail(user.email, "Password Reset Request", `Click the link to reset your password: ${resetUrl}`);
    console.log(resetToken)
}

//reset password
export const resetPasswordService = async (token, { password }) => {
    if (!password || password.length < 8) {
        throw new Error("Password must be at least 8 characters!");
    }

    const user = await getUserByResetTokenModel(hashToken(token));
    if (!user) {
        throw new Error("Reset token is invalid or has expired");
    }

    const passwordhash = await bcrypt.hash(password, 12);
    await updatePasswordModel(user.userid, passwordhash);
};

