const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },

  items: [
    {
      menuItemId: {
        type: Number,
        required: true
      },

      quantity: {
        type: Number,
        default: 1,
        min: 1
      }
    }
  ]
}, {
  timestamps: true
});

module.exports = mongoose.model("Cart", cartSchema);