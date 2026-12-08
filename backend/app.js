import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import path from "path";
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
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGO_URI) return;
  if (!dbConnectionPromise) {
    dbConnectionPromise = mongoose
      .connect(process.env.MONGO_URI)
      .then(() => console.log("MongoDB Connected ✅"))
      .catch((err) => {
        console.log("DB Error ❌:", err);
        dbConnectionPromise = null;
      });
  }
  await dbConnectionPromise;
};

ensureDbConnected();

const allowedOrigins = new Set([
  "https://anaskt.in",
  "https://www.anaskt.in",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);

app.use(cors({
  origin(origin, callback) {
    // Permit non-browser clients that do not send an Origin header.
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(async (req, res, next) => {
  await ensureDbConnected();
  next();
});

app.use("/images", express.static(path.join(process.cwd(), "public/images")));

const uploadDir = process.env.VERCEL ? os.tmpdir() : "public/images";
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

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
