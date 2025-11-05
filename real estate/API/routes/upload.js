// backend/routes/upload.js
import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

const router = express.Router();
const upload = multer({ dest: "temp/" });

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

// Upload Route
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;

    // Determine resource type (auto handles images/videos)
    const result = await cloudinary.uploader.upload(file.path, {
      resource_type: "auto",
      folder: "myapp_uploads",
    });

    // Delete temp file after upload
    fs.unlinkSync(file.path);

    res.status(200).json({ url: result.secure_url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed!" });
  }
});

export default router;
