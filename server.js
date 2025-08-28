const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/connectDB");
const path = require("path");

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB with error logging
connectDB();

// Create Express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/v1/transactions", require("./routes/TransactionRoute"));
app.use("/api/v1/users", require("./routes/userRoute"));

// Production config: serve client build files
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));

  // Handle client-side routing
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../client/build", "index.html"));
  });
} else {
  // Development fallback route
  app.get("/", (req, res) => {
    res.send("API is running...");
  });
}

// Start server and listen on specified port
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
