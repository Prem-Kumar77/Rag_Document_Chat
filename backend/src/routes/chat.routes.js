import express from "express";
import * as chatController from "../controllers/chat.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", requireAuth, chatController.askQuestion);

export default router;
