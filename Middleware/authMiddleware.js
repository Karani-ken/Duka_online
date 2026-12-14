/**
 * a middleware refers to a function that executes sequantially during the request-response cycle
 * 
 */
import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config()
//protect the routes: expects header Authorization: Bearer <token>
export const verifyToken = (req, res, next) => {
    const header = req.headers.authorization;
    
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ "message": "No token was provide!!" });
    }
    try {
        req.user = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET)
        next()
    } catch (error) {
        return res.status(401).json({ "message": "invalid or expired token!" });
    }
}

//usage: route delete user or authorizing and admin
export const authorizeRoles = (...roles) => (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({ "message": "Forbidden Access!!" })
    }

    next();
}

