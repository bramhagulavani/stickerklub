const mongoose = require("mongoose");

const categories = [
  "Anime",
  "Motivational",
  "Nature",
  "Tech",
  "Kawaii",
  "Gaming",
  "Aesthetic",
  "Other"
];

const tags = ["hot", "new", "low", ""];

const stickerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    stock: {
      type: Number,
      default: 0,
      min: 0
    },
    category: {
      type: String,
      enum: categories,
      default: "Other"
    },
    image: {
      type: String,
      default: ""
    },
    tag: {
      type: String,
      enum: tags,
      default: ""
    },
    isPremium: {
      type: Boolean,
      default: false
    },
    premiumNote: {
      type: String,
      default: ""
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: true }
  }
);

module.exports = mongoose.model("Sticker", stickerSchema);
