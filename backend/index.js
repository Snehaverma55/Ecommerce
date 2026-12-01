const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");

const app = express();
app.use(cors(
    {
        origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
       credentials: true
    }
));
app.use(express.json());
app.use(express.urlencoded({ extended: true}));


app.get("/", (req, res) => {
    res.send("buyNest Backend is working properly!");
} );
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

if (process.env.NODE_ENV === "production") {
    const buildPath = path.join(__dirname, "../frontend/my-app/build");
    app.use(express.static(buildPath));
    app.use((req, res, next) => {
        if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
        return res.sendFile(path.join(buildPath, "index.html"));
    });
}

const PORT = process.env.PORT || 5000;
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();