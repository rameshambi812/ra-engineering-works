import "./env.js";
import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { company, metrics, services, projects, processSteps } from "./seed.js";
import { addInquiry, getStorageLocation, readInquiries } from "./storage.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 5000;
const adminToken = process.env.ADMIN_TOKEN || "";
const allowedOrigin = process.env.CORS_ORIGIN || "*";

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

function requireAdmin(req, res, next) {
  if (!adminToken) {
    return res.status(503).json({
      error: "Admin access is not configured. Set ADMIN_TOKEN in the hosting environment."
    });
  }

  const token = req.headers.authorization?.replace("Bearer ", "");

  if (token !== adminToken) {
    return res.status(401).json({ error: "Invalid admin token." });
  }

  next();
}

app.get("/api/company", (_req, res) => {
  res.json(company);
});

app.get("/api/metrics", (_req, res) => {
  res.json(metrics);
});

app.get("/api/services", (_req, res) => {
  res.json(services);
});

app.get("/api/projects", (_req, res) => {
  res.json(projects);
});

app.get("/api/process", (_req, res) => {
  res.json(processSteps);
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "R. A. Engineering Works",
    storage: getStorageLocation()
  });
});

app.get("/api/inquiries", requireAdmin, async (_req, res) => {
  res.json(await readInquiries());
});

app.post("/api/inquiries", async (req, res) => {
  const { name, companyName, phone, email, projectType, message } = req.body;

  if (!name || !phone || !projectType || !message) {
    return res.status(400).json({
      error: "Name, phone, project type, and message are required."
    });
  }

  const inquiry = {
    id: crypto.randomUUID(),
    name,
    companyName: companyName || "",
    phone,
    email: email || "",
    projectType,
    message,
    status: "New",
    createdAt: new Date().toISOString()
  };

  await addInquiry(inquiry);
  res.status(201).json(inquiry);
});

const distPath = path.join(__dirname, "..", "dist");
app.use(express.static(distPath));

app.use((_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(port, () => {
  console.log(`R. A. Engineering Works API running on http://localhost:${port}`);
});
