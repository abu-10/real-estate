import express from "express"
import { userIsAdmin, userIsLoggedIn } from "../controllers/testuser.js";
import { verifyToken } from "../middleware/verifyToken.js";


const router = express.Router();

router.get("/user-is-logged-in", verifyToken, userIsLoggedIn);
router.get("/user-is-admin", userIsAdmin);

export default router;