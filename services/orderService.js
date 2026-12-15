import {
    createOrderModel,
    addOrderItemModel,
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
    const items = await Promise.all(
        cartItems.map(async ({ productid, quantity }) => {
            const product = await getProductByIdModel(productid);
            if (!product) throw new Error(`Product ${productid} not found`);
            if (quantity <= 0) throw new Error("Quantity must be greater than 0");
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