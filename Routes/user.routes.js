import express from "express";
import {
    getAllUsers,
    getUserProfile,
    getUsersByRole,
    addUser,
    updateUser,
    deleteUser,
    loginUser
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



export default route