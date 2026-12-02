const express = require("express");
const router = express.Router();

const Menu = require("../models/Menu");

// GET API - Fetch all menu items
router.get("/", async (req, res) => {
  try {
    const items = await Menu.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST API - Add a new menu item
router.post("/", async (req, res) => {
  try {
    const newItem = new Menu(req.body);
    const savedItem = await newItem.save();

    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;