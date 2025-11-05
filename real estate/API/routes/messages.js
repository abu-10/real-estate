import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { addMessage } from "../controllers/messages.js";

const router = express.Router();

router.post("/:chatId",verifyToken, addMessage);

export default router;