const Product = require('../model/product');
const cloudinary = require('../config/cloudinary');

const getProducts = async (req, res) => {
    try{
        const products = await Product.find({});
        res.json(products);

    }
    catch(error){
        res.status(500).json({message: 'Server error '});
    }
};
const getProductById = async (req, res) => {
    try{
        const product = await Product.findById(req.params.id);
        if(product){
            res.json(product);
        }
        else {
            res.status(404).json({ message: 'Product not found'});

        }
    }
    catch (error) {
        res.status(500).json({ message: 'Server error'});
    }
};


const createProduct = async (req, res) => {
    try{
    const { name, description, price, category, stock } = req.body;
        if (!name || !description || price == null || !category || stock == null) {
            return res.status(400).json({ message: "Name, description, price, category and stock are required" });
        }
    let imageUrl = '';
        if(req.file){
            const result = await cloudinary.uploader.upload(req.file.path);
            imageUrl = result.secure_url;
        }
        const product = new Product({
            name, 
            description,
            price,
            category,
            stock, 
            images: imageUrl ? [imageUrl] : []
        });
        const saveProduct = await product.save();
        res.status(201).json(saveProduct);
    }
    catch(error){
        res.status(500).json({message: 'Server error'});
    }

};


const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        let images = product.images;

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            images = [result.secure_url];
        }

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;
        product.stock = stock || product.stock;
        product.images = images;

        const updatedProduct = await product.save();

        res.json(updatedProduct);

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};

const deleteProduct = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};
module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };