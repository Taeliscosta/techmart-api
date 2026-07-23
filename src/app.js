import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import sellerRoutes from "./routes/sellerRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/seller", sellerRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "TechMart API funcionando!"
    });
});

export default app;