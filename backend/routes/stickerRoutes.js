const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const Sticker = require("../models/Sticker");
const { protectAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname);
    const baseName = path
      .basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .slice(0, 50);
    cb(null, `${Date.now()}-${baseName}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

const normalizeImagePath = (filePath) => {
  if (!filePath) return "";
  return `/uploads/${path.basename(filePath)}`;
};

router.get("/", async (req, res) => {
  try {
    const { cat, tag, premium } = req.query;
    const query = { isAvailable: true };

    if (cat && cat !== "All") {
      query.category = cat;
    }

    if (tag) {
      query.tag = tag;
    }

    if (premium === "true") {
      query.isPremium = true;
    }

    if (premium === "false") {
      query.isPremium = { $ne: true };
    }

    const stickers = await Sticker.find(query).sort({ createdAt: -1 });
    return res.json(stickers);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch stickers" });
  }
});

router.get("/premium", async (_, res) => {
  try {
    const stickers = await Sticker.find({ isAvailable: true, isPremium: true }).sort({ createdAt: -1 });
    return res.json(stickers);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch premium stickers" });
  }
});

router.get("/admin/all", protectAdmin, async (_, res) => {
  try {
    const stickers = await Sticker.find().sort({ createdAt: -1 });
    return res.json(stickers);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch all stickers" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const sticker = await Sticker.findById(req.params.id);

    if (!sticker) {
      return res.status(404).json({ message: "Sticker not found" });
    }

    return res.json(sticker);
  } catch (error) {
    return res.status(400).json({ message: "Invalid sticker id" });
  }
});

router.post("/", protectAdmin, upload.single("image"), async (req, res) => {
  try {
    const sticker = await Sticker.create({
      ...req.body,
      image: normalizeImagePath(req.file?.path)
    });

    return res.status(201).json(sticker);
  } catch (error) {
    return res.status(400).json({ message: "Failed to create sticker", error: error.message });
  }
});

router.put("/:id", protectAdmin, upload.single("image"), async (req, res) => {
  try {
    const sticker = await Sticker.findById(req.params.id);
    if (!sticker) {
      return res.status(404).json({ message: "Sticker not found" });
    }

    if (req.file && sticker.image) {
      const oldImage = path.join(uploadDir, path.basename(sticker.image));
      if (fs.existsSync(oldImage)) {
        fs.unlinkSync(oldImage);
      }
    }

    const updated = await Sticker.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        ...(req.file ? { image: normalizeImagePath(req.file.path) } : {})
      },
      { new: true, runValidators: true }
    );

    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: "Failed to update sticker", error: error.message });
  }
});

router.delete("/:id", protectAdmin, async (req, res) => {
  try {
    const sticker = await Sticker.findById(req.params.id);
    if (!sticker) {
      return res.status(404).json({ message: "Sticker not found" });
    }

    if (sticker.image) {
      const imagePath = path.join(uploadDir, path.basename(sticker.image));
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await sticker.deleteOne();
    return res.json({ message: "Sticker deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete sticker" });
  }
});

router.patch("/:id/stock", protectAdmin, async (req, res) => {
  try {
    const { stock } = req.body;
    if (typeof stock !== "number" || stock < 0) {
      return res.status(400).json({ message: "Stock must be a non-negative number" });
    }

    const sticker = await Sticker.findByIdAndUpdate(
      req.params.id,
      { stock, isAvailable: stock > 0 },
      { new: true, runValidators: true }
    );

    if (!sticker) {
      return res.status(404).json({ message: "Sticker not found" });
    }

    return res.json(sticker);
  } catch (error) {
    return res.status(400).json({ message: "Failed to update stock" });
  }
});

module.exports = router;
