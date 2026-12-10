import express from "express";
import {
    getAllUsers,
    getUserProfile,
    getUsersByRole,
    addUser,
    updateUser,
    deleteUser,
    loginUser,
    forgotPassword,
    resetPassword
} from "../Controller/userController.js";
const route = express.Router();

//create the endpoints

route.get("/all-users", getAllUsers)
route.get("/:id", getUserProfile)
route.get("/role/:role", getUsersByRole)
route.post("/add-user", addUser)
route.post("/login", loginUser)
route.put("/update/:id", updateUser)
route.delete("/delete/:id", deleteUser)
route.post("/forgot-password", forgotPassword)
route.post("/reset-password/:token", resetPassword)



export default route