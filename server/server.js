
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API route
app.get("/", (req, res) => {
    res.send("Welcome to DriveEase API!");
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
    console.log(`DriveEase server running on port ${PORT}`);
});
