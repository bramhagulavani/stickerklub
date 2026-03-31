const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    sticker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sticker",
      required: true
    },
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    qty: {
      type: Number,
      required: true,
      min: 1
    },
    isPremium: {
      type: Boolean,
      default: false
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true,
      trim: true
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: "Order must contain at least one item"
      }
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    paymentMethod: {
      type: String,
      enum: ["UPI", "COD"],
      required: true
    },
    orderMethod: {
      type: String,
      enum: ["WhatsApp", "Online"],
      default: "Online"
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Packed", "Delivered"],
      default: "Pending"
    },
    orderId: {
      type: String,
      unique: true
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: true }
  }
);

orderSchema.pre("validate", function generateOrderId(next) {
  if (!this.orderId) {
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    this.orderId = `SD-${randomDigits}`;
  }
  next();
});

module.exports = mongoose.model("Order", orderSchema);
