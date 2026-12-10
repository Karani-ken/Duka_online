// middleware refers to functions that execute sequentially during
//  the request-response cycle. They sit between the incoming client request and 
// the server's final route handler, acting as a processing pipeline
import jwt from 'jsonwebtoken'
//protect routes: expects header Authorization: Bearer <token>
export const verifyToken = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ "message": "No token provided" });
    }

    try {
        req.user = jwt.verify(header.spliy(" ")[1], process.env.JWT_SECRET) //{id, role}
        next()
    } catch (error) {
        return res.status(401).json({ "message": "Invalid or expired token" });
    }
}

//usage: router.delete("/:id", verifyToken, authorizeRoles("admin"), deleteUser)
export const authorizeRoles = (...roles) => (req, res, next) => {
    if (!req.user | !roles.includes(req.user.role)) {
        return res.status(403).json({ "message": "Forbidden" });
    }

    next();
}