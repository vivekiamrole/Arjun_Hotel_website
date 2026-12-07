
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Import menu routes
const menuRoutes = require("./routes/menuRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Arjun Hotel Backend API is running successfully!"
  });
});

// Health Check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy"
  });
});

// Menu API Routes
app.use("/api/menu", menuRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("ARJUN HOTEL BACKEND");
  console.log(`Server running on port ${PORT}`);
  console.log("--------------------------------");
});
