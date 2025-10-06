import { Router } from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { submitRSVP, validateQR, eventRSVPs, getMyRSVPs } from "../controllers/rsvpController.js";

const router = Router();

router.post("/", requireAuth, submitRSVP);
router.get("/me", requireAuth, getMyRSVPs);
router.post("/validate", validateQR);
router.get("/event/:eventId", requireAuth, eventRSVPs); // host/admin only (checked in controller)

export default router;
