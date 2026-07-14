const express = require("express");
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const { createOrder, getOrders, getOrderById, updateOrderStatus, myOrders } = require("../controllers/orderController");

// And update the route:

const router = express.Router();

router.route('/myorders').get(protect, myOrders);
router.route('/').post(protect, createOrder).get(protect, admin, getOrders);
router.route('/:id/status').put(protect, admin, updateOrderStatus);
router.route('/:id').get(protect, getOrderById);
module.exports = router;