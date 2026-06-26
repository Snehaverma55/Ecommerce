const express = require("express");
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct} = require("../controllers/productController")
const multer = require('multer');
const upload = multer({ dest: 'uploads/'});


const router = express.Router();
//all product
router.route('/').get(getProducts).post(protect, admin, createProduct);
//specific product
router.route('/:id').get(getProductById).put(protect, admin, updateProduct).delete(protect, admin, deleteProduct);

module.exports = router; 