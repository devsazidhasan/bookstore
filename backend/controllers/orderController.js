const asyncHandler = require("../utils/asyncHandler");
const Order = require("../models/Order");

exports.createOrder = asyncHandler(async (req, res) => {
    const { orderItems, totalPrice } = req.body;
    if (!orderItems || orderItems.length === 0) {
        res.status(400);
        throw new Error("No order items");
    }
    const order = new Order({ user: req.user._id, orderItems, totalPrice });
    const created = await order.save();
    res.status(201).json(created);
});

exports.getOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({}).populate("user", "name email");
    res.json(orders);
});
