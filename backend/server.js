const dns = require("dns");

if (process.env.NODE_ENV !== "production") {
  dns.setServers(["10.14.176.234"]);
}
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const itemRoutes = require("./routes/itemRoutes");
app.use("/items", itemRoutes);
const cartRoutes = require("./routes/cartRoutes");
app.use("/cart", cartRoutes);

app.get("/", (req, res) => {
  res.send("SAVORA Backend is running!");
});

// Connect MongoDB BEFORE starting the server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}

startServer();