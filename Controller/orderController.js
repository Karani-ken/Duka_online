import {
    createOrderService,
    getCustomerOrdersService
} from "../services/orderService.js";

export const createOrder = async (req, res) => {
    try {
        const order = await createOrderService(req.user.id);
        return res.status(201).json(order);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await getCustomerOrdersService(req.user.id);
        return res.status(200).json(orders);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};



