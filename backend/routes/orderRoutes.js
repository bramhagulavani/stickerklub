const express = require("express");
const Order = require("../models/Order");
const Sticker = require("../models/Sticker");
const { protectAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

const validStatuses = ["Pending", "Confirmed", "Packed", "Delivered"];

router.post("/", async (req, res) => {
  const { customerName, phone, address, items, paymentMethod, orderMethod = "Online" } = req.body;

  if (!customerName || !phone || !address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  if (!["UPI", "COD"].includes(paymentMethod)) {
    return res.status(400).json({ message: "Invalid payment method" });
  }

  try {
    const rollbackOps = [];
    const mappedItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const qty = Number(item.qty || 1);
      if (!item.sticker || qty < 1) {
        throw new Error("Invalid order item");
      }

      const sticker = await Sticker.findOneAndUpdate(
        {
          _id: item.sticker,
          stock: { $gte: qty },
          isAvailable: true
        },
        {
          $inc: { stock: -qty }
        },
        {
          new: true
        }
      );

      if (!sticker) {
        for (const rollback of rollbackOps) {
          await Sticker.findByIdAndUpdate(rollback.stickerId, {
            $inc: { stock: rollback.qty },
            isAvailable: true
          });
        }
        throw new Error("One or more stickers are out of stock");
      }

      rollbackOps.push({ stickerId: sticker._id, qty });

      if (sticker.stock === 0) {
        sticker.isAvailable = false;
        await sticker.save();
      }

      mappedItems.push({
        sticker: sticker._id,
        name: sticker.name,
        price: sticker.price,
        qty,
        isPremium: Boolean(sticker.isPremium)
      });

      totalAmount += sticker.price * qty;
    }

    const order = await Order.create({
      customerName,
      phone,
      address,
      items: mappedItems,
      totalAmount,
      paymentMethod,
      orderMethod
    });

    return res.status(201).json(order);
  } catch (error) {
    return res.status(400).json({ message: error.message || "Failed to place order" });
  }
});

router.get("/", protectAdmin, async (_, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch orders" });
  }
});

router.patch("/:id/status", protectAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.json(order);
  } catch (error) {
    return res.status(400).json({ message: "Failed to update order status" });
  }
});

module.exports = router;
