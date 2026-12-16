import { Router } from "express";
import {
    createOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus
} from "../Controller/orderController.js";
import { verifyToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.use(verifyToken);     

router.post("/create", createOrder);
router.get("/my-orders", getMyOrders);   // must come before /:orderid
router.get("/", authorizeRoles("admin"), getAllOrders);
router.get("/:orderid", getOrderById);
router.patch("/:orderid/status", authorizeRoles("admin"), updateOrderStatus);

export default router;