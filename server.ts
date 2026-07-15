import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import multer from "multer";

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use("/uploads", express.static(uploadsDir));

  app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    
    // Return the uploaded file information
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({
      id: req.file.filename,
      name: req.file.originalname,
      size: req.file.size,
      url: fileUrl,
      date: new Date().toISOString(),
    });
  });

  // Get image metadata (mocked DB since we just have files)
  app.get("/api/image/:id", (req, res) => {
    const filePath = path.join(uploadsDir, req.params.id);
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      return res.json({
        id: req.params.id,
        name: req.params.id,
        size: stats.size,
        url: `/uploads/${req.params.id}`,
        date: stats.mtime.toISOString(),
      });
    }
    res.status(404).json({ error: "Not found" });
  });

  // Delete image
  app.delete("/api/image/:id", (req, res) => {
    const fileName = path.basename(req.params.id);
    const filePath = path.join(uploadsDir, fileName);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
        return res.json({ success: true });
      } catch (err) {
        return res.status(500).json({ error: "Failed to delete" });
      }
    }
    res.status(404).json({ error: "Not found" });
  });

  app.get("/api/images", (req, res) => {
    try {
      const files = fs.readdirSync(uploadsDir);
      const images = files.map(filename => {
        const filePath = path.join(uploadsDir, filename);
        const stats = fs.statSync(filePath);
        return {
          id: filename,
          name: filename.replace(/^\d+-/, ''), // remove timestamp prefix
          url: `/uploads/${filename}`,
          size: stats.size,
          date: stats.mtime.toISOString(),
        };
      }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      res.json(images);
    } catch (err) {
      res.status(500).json({ error: "Failed to list images" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
