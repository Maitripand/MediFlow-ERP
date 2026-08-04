const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();

// Connect Database
require("./db");

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 MediFlow ERP Backend Running Successfully...");
});

// Import Routes
const medicineRoutes = require("./routes/medicines");
const supplierRoutes = require("./routes/suppliers");
const purchaseRoutes = require("./routes/purchases");
const billRoutes = require("./routes/bills");

// API Routes
app.use("/api/medicines", medicineRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/bills", billRoutes);
app.use("/api/customers", require("./routes/customers"));

// Test Database Connection
const db = require("./db");

app.get("/api/test-db", (req, res) => {
    db.query("SELECT 1", (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Connection Failed",
                error: err,
            });
        }

        res.json({
            success: true,
            message: "Database Connected Successfully",
            result,
        });
    });
});

// Handle Invalid Routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found",
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("===================================");
    console.log(`🚀 Server Running on Port ${PORT}`);
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("===================================");
});