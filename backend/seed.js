require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./model/User");
const Product = require("./model/product");
const Order = require("./model/order");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    // Hash password
    const hashedPassword = await bcrypt.hash("123456", 10);

    // Create Users
    const users = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedPassword,
        role: "admin",
      },
      {
        name: "Sneha Verma",
        email: "sneha@example.com",
        password: hashedPassword,
        role: "user",
      },
      {
        name: "Rahul Sharma",
        email: "rahul@example.com",
        password: hashedPassword,
        role: "user",
      },
    ]);

    // Create Products
    const products = await Product.insertMany([
      {
        name: "iPhone 15",
        description: "Apple iPhone 15 128GB",
        price: 79999,
        stock: 25,
        category: "Mobiles",
        images: ["https://via.placeholder.com/300"],
      },
      {
        name: "Samsung Galaxy S24",
        description: "Samsung Flagship Phone",
        price: 69999,
        stock: 20,
        category: "Mobiles",
        images: ["https://via.placeholder.com/300"],
      },
      {
        name: "Boat Rockerz 450",
        description: "Wireless Bluetooth Headphones",
        price: 1999,
        stock: 100,
        category: "Accessories",
        images: ["https://via.placeholder.com/300"],
      },
      {
        name: "HP Pavilion Laptop",
        description: "16GB RAM, 512GB SSD",
        price: 65999,
        stock: 15,
        category: "Laptops",
        images: ["https://via.placeholder.com/300"],
      },
    ]);

    // Create Orders
    await Order.insertMany([
      {
        user: users[1]._id,
        items: [
          {
            productId: products[0]._id,
            qty: 1,
            price: products[0].price,
          },
        ],
        totalAmount: 79999,
        address: {
          fullName: "Sneha Verma",
          street: "MG Road",
          city: "Bhopal",
          country: "India",
        },
        paymentId: "PAY_10001",
        status: "pending",
      },
      {
        user: users[2]._id,
        items: [
          {
            productId: products[2]._id,
            qty: 2,
            price: products[2].price,
          },
        ],
        totalAmount: 3998,
        address: {
          fullName: "Rahul Sharma",
          street: "Connaught Place",
          city: "Delhi",
          country: "India",
        },
        paymentId: "PAY_10002",
        status: "delivered",
      },
      {
        user: users[1]._id,
        items: [
          {
            productId: products[3]._id,
            qty: 1,
            price: products[3].price,
          },
        ],
        totalAmount: 65999,
        address: {
          fullName: "Sneha Verma",
          street: "Hazratganj",
          city: "Lucknow",
          country: "India",
        },
        paymentId: "PAY_10003",
        status: "shipped",
      },
    ]);

    console.log("Dummy data inserted successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
