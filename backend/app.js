import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import os from "os";
import dns from "dns";
import dotenv from "dotenv";
import {
  addExperience,
  addnewskill,
  addProject,
  getExperience,
  getProjects,
  getskilllist,
  deleteSkill,
  updateSkill,
  deleteProject,
  updateProject,
  deleteExperience,
  updateExperience,
  removeBackground,
  getProfile,
  updateProfile,
  submitContactMessage,
  getContactMessages,
  deleteContactMessage
} from "./controller/controller.js";

dotenv.config();

// Fix Windows local ISP/router DNS refusing MongoDB Atlas SRV queries
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const app = express();

// Safe cached MongoDB connection (works locally and in Vercel serverless)
let dbConnectionPromise = null;
const ensureDbConnected = async () => {
  if (mongoose.connection.readyState === 1) return true;
  if (!process.env.MONGO_URI) return false;

  if (mongoose.connection.readyState === 2 && !dbConnectionPromise) {
    dbConnectionPromise = mongoose.connection
      .asPromise()
      .catch(() => null)
      .finally(() => {
        dbConnectionPromise = null;
      });
  }

  if (!dbConnectionPromise) {
    dbConnectionPromise = mongoose
      .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 8000,
        maxPoolSize: 10
      })
      .then(() => {
        console.log("MongoDB Connected ✅");
        return true;
      })
      .catch((err) => {
        console.log("DB Error ❌:", err);
        return false;
      })
      .finally(() => {
        dbConnectionPromise = null;
      });
  }

  await dbConnectionPromise;
  return mongoose.connection.readyState === 1;
};

if (!process.env.VERCEL) {
  ensureDbConnected();
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const extraOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = new Set([
  "https://anaskt.in",
  "https://www.anaskt.in",
  "https://anasktin.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...extraOrigins
]);

app.use(cors({
  origin(origin, callback) {
    // Permit non-browser clients that do not send an Origin header.
    const normalizedOrigin = origin ? origin.replace(/\/+$/, "") : "";
    if (!normalizedOrigin || allowedOrigins.has(normalizedOrigin)) {
      return callback(null, true);
    }
    const corsError = new Error("Origin is not allowed by CORS");
    corsError.statusCode = 403;
    return callback(corsError);
  },
  credentials: true,
  methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(async (req, res, next) => {
  const dbOptional =
    req.method === "OPTIONS" ||
    req.path === "/" ||
    req.path === "/remove-background" ||
    req.path.startsWith("/images");
  let connected = await ensureDbConnected();
  if (!connected && !dbOptional) {
    connected = await ensureDbConnected();
  }
  if (!dbOptional && !connected) {
    return res.status(503).json({
      success: false,
      message: "Database connection unavailable"
    });
  }
  next();
});

app.use("/images", express.static(path.join(__dirname, "public/images")));

const uploadDir = process.env.VERCEL ? os.tmpdir() : path.join(__dirname, "public/images");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio API is running",
    dbConnected: mongoose.connection.readyState === 1,
    dbName: mongoose.connection.name || null
  });
});

// Skills routes
app.post("/skills", addnewskill);
app.get("/skills", getskilllist);
app.delete("/skills/:id", deleteSkill);
app.put("/skills/:id", updateSkill);

// Projects routes
const projectUploads = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "thumbnail", maxCount: 1 }
]);
app.post("/projects", projectUploads, addProject);
app.get("/projects", getProjects);
app.delete("/projects/:id", deleteProject);
app.put("/projects/:id", projectUploads, updateProject);

// Experience routes
app.post("/experience", addExperience);
app.get("/experience", getExperience);
app.delete("/experience/:id", deleteExperience);
app.put("/experience/:id", updateExperience);

// Bria background removal
app.post("/remove-background", removeBackground);

// Dynamic profile & resume settings
app.get("/profile", getProfile);
app.put(
  "/profile",
  upload.fields([
    { name: "heroImage", maxCount: 1 },
    { name: "aboutImage", maxCount: 1 },
    { name: "resume", maxCount: 1 }
  ]),
  updateProfile
);

// Contact messages
app.post("/contact", submitContactMessage);
app.get("/contact", getContactMessages);
app.delete("/contact/:id", deleteContactMessage);

// 404 handler for unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Centralized JSON error handler (including CORS and upload failures)
app.use((err, req, res, next) => {
  const status = err.statusCode || err.status || (err.name === "MulterError" ? 400 : 500);
  if (status >= 500) {
    console.error("Unhandled API Error:", err);
  }
  res.status(status).json({
    success: false,
    message: err.message || "Internal server error"
  });
});

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
