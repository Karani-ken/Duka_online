import {
    createOrderService,
    getOrdersByCustomerIdService,
    getOrderByIdService,
    getAllOrdersService,
    getOrdersByStatusService,
    updateOrderStatusService
} from "../services/orderService.js";

export const createOrder = async (req, res) => {
    try {
        const order = await createOrderService(req.user.userid);
        return res.status(201).json(order);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await getOrdersByCustomerIdService(req.user.userid);
        return res.status(200).json(orders);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await getOrderByIdService(req.params.orderid);

        // Customers can only see their own orders
        if (req.user.role !== "admin" && order.customerid !== req.user.userid) {
            return res.status(404).json({ message: "Order not found" });
        }
        return res.status(200).json(order);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const { status } = req.query;
        const orders = status
            ? await getOrdersByStatusService(status)
            : await getAllOrdersService();
        return res.status(200).json(orders);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const order = await updateOrderStatusService(
            req.params.orderid,
            req.body?.status
        );
        return res.status(200).json(order);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};