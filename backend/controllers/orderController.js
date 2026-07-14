const Order = require("../model/order");
const sendEmail = require("../utils/sendEmail");

// Create Order
const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, address, paymentId } = req.body;

        if (!items || items.length === 0 || !totalAmount || !address) {
            return res.status(400).json({
                success: false,
                message: "Invalid order data",
            });
        }

        const order = await Order.create({
            user: req.user._id,
            items,
            totalAmount,
            address,
            paymentId,
        });

        const emailMessage = `
Hello ${req.user.name},

Thank you for shopping with E-Shop!

Your order has been placed successfully.

Order ID : ${order._id}
Total Amount : ₹${order.totalAmount}
Payment ID : ${paymentId || "Cash on Delivery"}
Status : Pending

Thank you for choosing E-Shop!
`;

        await sendEmail(
            req.user.email,
            "Order Confirmation - E-Shop",
            emailMessage
        );

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            order,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// Get Logged-in User Orders
const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate("items.productId", "name images price")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get All Orders (Admin)
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.productId", "name price images")
            .sort({ createdAt: -1 });

        const totalRevenue = orders.reduce(
            (sum, order) => sum + order.totalAmount,
            0
        );

        res.status(200).json({
            success: true,
            totalOrders: orders.length,
            totalRevenue,
            orders,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Single Order
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("user", "name email")
            .populate("items.productId", "name price images");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        res.status(200).json({
            success: true,
            order,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
// Update Order Status (Admin)
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findById(req.params.id)
            .populate("user", "name email");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        order.status = status;

        // If order is delivered, save delivery date
        if (status === "delivered") {
            order.deliveredAt = Date.now();
        }

        await order.save();

        // Send status update email
        const emailMessage = `
Hello ${order.user.name},

Your order status has been updated.

Order ID: ${order._id}
New Status: ${status}

Thank you for shopping with E-Shop!

Regards,
E-Shop Team
`;

        await sendEmail(
            order.user.email,
            "Order Status Updated - E-Shop",
            emailMessage
        );

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createOrder,
    myOrders,
    getOrders,
    getOrderById,
    updateOrderStatus
};