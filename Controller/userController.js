import pool from "../Db/db.js"
import bcrypt from "bcryptjs";

//get all users
export const getAllUsers = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM users`);
        return res.json(result.rows)
    } catch (error) {
        return res.status(400).json({ "error": `An error occured ${error.message}` })
    }

}

//get user profile
export const getUserProfile = async (req, res) => {
    //user id
    const { id } = req.params
    const result = await pool.query(`SELECT * FROM users WHERE userid = $1`, [id])
    console.log(result.rows.length)
    if (result.rows.length === 0) {
        return res.status(404).json({ error: "User not found!!" })
    }

    return res.json(result.rows[0])
}

//get user by role
export const getUsersByRole = async (req, res) => {
    const { role } = req.params

    const result = await pool.query(`SELECT * FROM users WHERE role = $1`, [role])
    if (result.rows.length === 0) {
        return res.status(400).json({ "error": `role of ${role} does not exist` })
    }
    return res.json(result.rows)
}

//add new user
export const addUser = async (req, res) => {
    const { username, fullname, email, password, role } = req.body;
    //field validation
    if (!username || !fullname || !email || !password || !role) {
        return res.status(400).json({ error: "All the fields are required!!!" })
    }
    
    console.log(password)
    //hashing the password
    const hashedPassword = await bcrypt.hash(password, 12); //salt 12 or 10 
    console.log(hashedPassword)
    const result = await pool.query(
        `INSERT INTO users (username, fullname, email, password , role)
        VALUES($1, $2, $3, $4, $5)
        RETURNING *`, [username, fullname, email, hashedPassword, role]
    )

    return res.status(201).json({
        "message": "User was added successfully!!",
        "result": result.rows[0]
    })
}


//update a user
export const updateUser = async (req, res) => {
    const { id } = req.params
    const { newUsername, newFullname, newEmail, newPassword, newRole } = req.body

    //check if the user exists
    const userresult = await pool.query(`SELECT * FROM users WHERE userid = $1`, [id]);

    if (userresult.rows.length === 0) {
        return res.status(404).json({ "error": "User not found" })
    }

    const user = result.rows[0]

    const updatedUser = {
        username: newUsername ? newUsername : user.username,
        fullname: newFullname ? newFullname : user.fullname,
        email: newEmail ? newEmail : user.email,
        password: newPassword ? newPassword : user.password,
        role: newRole ? newRole : user.role
    }

    //update the user
    const updateresult = await pool.query(
        `UPDATE users SET username = $1, 
         fullname = $2, 
         email = $3, 
         password = $4,
         role = $5
         RETURNING *`,
        [
            updatedUser.username,
            updatedUser.fullname,
            updatedUser.email,
            updatedUser.password,
            updatedUser.role
        ]
    )



    return res.json(updateresult.rows[0])
}


//delete a user
export const deleteUser = (req, res) => {
    //user from the request params
    const userId = req.params.id

    //check if the user exist
    const userResult = pool.query(`SELECT * FROM users WHERE userid = $1`, [userId])

    if (userResult.rows.length === 0) {
        return res.status(404).json({ "error": "user not found" })
    }

    const result = pool.query(
        `DELETE FROM users WHERE userid = $1 RETURNING *`, [userId]
    )

    return res.json({
        message: "User deleted Successfully",
        user: result.rows[0]
    })


}