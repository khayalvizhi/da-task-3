const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const Menu = require("../models/Menu");

// GET: Retrieve a customer's cart
router.get("/:sessionId", async (req, res) => {
  try {
    const cart = await Cart.findOne({
      sessionId: req.params.sessionId
    });

    if (!cart) {
      return res.json({ sessionId: req.params.sessionId, items: [] });
    }

    const populatedItems = await Promise.all(
      cart.items.map(async (cartItem) => {
        const menuItem = await Menu.findOne({
          id: cartItem.menuItemId
        });

        if (!menuItem) return null;

        return {
          ...menuItem.toObject(),
          quantity: cartItem.quantity
        };
      })
    );

    res.json({
      sessionId: cart.sessionId,
      items: populatedItems.filter(Boolean)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// POST: Add an item to the cart
router.post("/:sessionId/add", async (req, res) => {
  try {
    const { itemId } = req.body;
    const sessionId = req.params.sessionId;

    if (!Number.isInteger(itemId)) {
      return res.status(400).json({ message: "Valid itemId is required" });
    }

    const menuItem = await Menu.findOne({ id: itemId });

    if (!menuItem) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    let cart = await Cart.findOne({ sessionId });

    if (!cart) {
      cart = new Cart({ sessionId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.menuItemId === itemId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({ menuItemId: itemId, quantity: 1 });
    }

    await cart.save();

    res.status(200).json({ message: "Item added to cart", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// PUT: Change item quantity
router.put("/:sessionId/update", async (req, res) => {
  try {
    const { itemId, quantity } = req.body;

    if (!Number.isInteger(itemId) || !Number.isInteger(quantity) || quantity < 0) {
      return res.status(400).json({ message: "Invalid itemId or quantity" });
    }

    const cart = await Cart.findOne({ sessionId: req.params.sessionId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    if (quantity === 0) {
      cart.items = cart.items.filter(
        (item) => item.menuItemId !== itemId
      );
    } else {
      const item = cart.items.find(
        (item) => item.menuItemId === itemId
      );

      if (!item) {
        return res.status(404).json({ message: "Item not found in cart" });
      }

      item.quantity = quantity;
    }

    await cart.save();

    res.json({ message: "Cart updated", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// DELETE: Remove an item from the cart
router.delete("/:sessionId/:itemId", async (req, res) => {
  try {
    const itemId = Number(req.params.itemId);

    const cart = await Cart.findOne({ sessionId: req.params.sessionId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.menuItemId !== itemId
    );

    await cart.save();

    res.json({ message: "Item removed", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;