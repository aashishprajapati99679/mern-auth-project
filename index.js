import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import productRouter from './routes/productRoutes.js'

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
connectDB();

// Routes
app.use("/user", userRouter);
app.use("/product",productRouter);

// Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server Running Successfully"
    });
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});