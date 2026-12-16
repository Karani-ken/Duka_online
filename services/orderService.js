import {
    createOrderModel,
    addOrderItemModel,
<<<<<<< HEAD
    getOrderByCustomerIdModel,
    getOrderByOrderIdModel,
    updateOrderStatusModel,
    getAllOrdersModel,
    getOrdersByStatusModel,
    getOrderItemsByOrderIdModel
} from "../models/orderModel.js";

import {
    getCartByCustomerIdModel,
    getCartItemsByCartIdModel,
    clearCartModel
} from "../models/cartModel.js";

import { getUserProfileModel } from "../models/userModel.js";
import {
    getProductByIdModel,
    decrementProductStockModel
} from "../models/productModel.js";

// Allowed status changes. Match these to your orders table.
const STATUS_TRANSITIONS = {
    pending: ["paid", "cancelled"],
    paid: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: []
};

export const createOrderService = async (customerid) => {
    if (!customerid) throw new Error("Customer ID is required");

    const customer = await getUserProfileModel(customerid);
    if (!customer) throw new Error("Customer not found");

    const cart = await getCartByCustomerIdModel(customerid);
    if (!cart) throw new Error("Cart not found");

    const cartItems = await getCartItemsByCartIdModel(cart.cartid);
    if (cartItems.length === 0) throw new Error("Cart is empty");

    // Take prices from the database, never from the client
=======
    getAllOrdersModel,
    getCustomerOrdersModel,
    getOrderItemsModel
} from "../models/ordersModel.js";

//cart models
import { getCartByCustomerIdModel, getCartItemsModel, clearCartModel } from "../models/cartModel.js"


import { getProductByIdModel, decrementProductStock } from "../models/productModel.js"

//creating a new order
export const createOrderService = async (customerid) => {
    if (!customerid) throw new Error("Customer ID is required!")

    //get the customer cart
    const cart = await getCartByCustomerIdModel(customerid);
    if (!cart) throw new Error("cart not found!");

    //get cart items
    const cartItems = await getCartItemsModel(cart.cartid);
    if (cartItems.length === 0) throw new Error("Cart is empty!!");

    //take prices from the database
>>>>>>> 9497c23de129badcf98be5aa2bada4fd994c1b24
    const items = await Promise.all(
        cartItems.map(async ({ productid, quantity }) => {
            const product = await getProductByIdModel(productid);
            if (!product) throw new Error(`Product ${productid} not found`);
            if (quantity <= 0) throw new Error("Quantity must be greater than 0");
<<<<<<< HEAD
            if (product.stock < quantity) {
                const name = product.product_name ?? `Product ${productid}`;
                throw new Error(
                    `Not enough stock for ${name} (only ${product.stock} left)`
                );
            }
            return { productid, quantity, price: Number(product.price) };
        })
    );

    // Add in cents to avoid floating point errors
    const totalCents = items.reduce(
        (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
        0
    );
    //total amount 
    const totalAmount = totalCents / 100
    const order = await createOrderModel(customerid, totalAmount);

    const orderItems = [];
    for (const { productid } of items) {
        orderItems.push(await addOrderItemModel(order.orderid, productid));
    }

    // Reduce product stock once the order is saved.
    // The update is conditional on stock >= quantity, so a concurrent order
    // cannot oversell the same item.
    for (const { productid, quantity } of items) {
        const updated = await decrementProductStockModel(productid, quantity);
        if (!updated) {
            throw new Error(
                `Stock for product ${productid} changed while placing the order, please try again`
            );
        }
    }

    await clearCartModel(cart.cartid);

    return { ...order, items: orderItems };
};

export const getOrdersByCustomerIdService = async (customerid) => {
    if (!customerid) throw new Error("Customer ID is required");
    return getOrderByCustomerIdModel(customerid);
};

export const getOrderByIdService = async (orderid) => {
    if (!orderid) throw new Error("Order ID is required");

    const order = await getOrderByOrderIdModel(orderid);
    if (!order) throw new Error("Order not found");

    const items = await getOrderItemsByOrderIdModel(orderid);
    return { ...order, items };
};

export const getAllOrdersService = async () => getAllOrdersModel();

export const getOrdersByStatusService = async (status) => {
    if (!Object.hasOwn(STATUS_TRANSITIONS, status)) {
        throw new Error("Invalid order status");
    }
    return getOrdersByStatusModel(status);
};

export const updateOrderStatusService = async (orderid, status) => {
    if (!orderid) throw new Error("Order ID is required");

    const order = await getOrderByOrderIdModel(orderid);
    if (!order) throw new Error("Order not found");

    if (!STATUS_TRANSITIONS[order.status]?.includes(status)) {
        throw new Error(`Cannot change status from ${order.status} to ${status}`);
    }
    return updateOrderStatusModel(orderid, status);
};
=======
            if (product.stock < quantity) throw new Error(`Product ${productid} quantity is not enough`)
            return { productid, quantity, price: Number(product.price) }
        })
    );

    //Store the currency in the lowest denomination (Cents)
    const totalCents = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0)

    //convert into a shilling
    const totalAmount = totalCents / 100

    //create the order
    const order = await createOrderModel(customerid, totalAmount);

    //add order items
    const orderItems = [];
    for (const { productid } of items) {
        orderItems.push(await addOrderItemModel(order.orderid, productid))
    }

    //Reduce product stock once the order is saved
    for (const { productid, quantity } of items) {
        const updated = await decrementProductStock(productid, quantity);
        if (!updated) {
            throw new Error(`Stock for product ${productid} changes while placing the order, please try again!!`)
        }
    }

    //clear the cart
    await clearCartModel(cart.cartid);
    return { ...order, items: orderItems }

}

//get order by customer id
export const getCustomerOrdersService = async (customerid) => {
    if (!customerid) throw new Error("Customer id is required!!")

    const order = await getCustomerOrdersModel(customerid)

    if (!order) throw new Error("Order not found!!");

    const orderItems = await getOrderItemsModel(order.orderid);

    if (orderItems.length === 0) throw new Error("Order Items not found!!")

    const items = orderItems.map(async (item) => {
        const product = await getProductByIdModel(item.productid)

        return { ...item, product }
    })

    return { ...order, items: items }
}
>>>>>>> 9497c23de129badcf98be5aa2bada4fd994c1b24
