import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

import * as documentController from "../controllers/document.controller.js";
import { requireAuth } from "../middleware/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, "..", "..", "uploads");

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, `${randomUUID()}${path.extname(file.originalname)}`),
});

function fileFilter(req, file, cb) {
  cb(null, file.mimetype === "application/pdf");
}

const upload = multer({ storage, fileFilter, limits: { fileSize: MAX_FILE_SIZE_BYTES } });

const router = express.Router();

router.use(requireAuth);

router.post("/", upload.single("file"), documentController.uploadDocument);
router.get("/", documentController.listDocuments);
router.get("/:id", documentController.getDocument);
router.delete("/:id", documentController.deleteDocument);

export default router;
