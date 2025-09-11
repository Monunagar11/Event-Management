import express from "express";
import {
  createEvent,
  getAllEvents,
  getMyEvents,
  getEventById,
  deleteEvent,
  updateEventById
} from "../controllers/eventController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public
router.get("/", getAllEvents);
router.get("/:id", getEventById);

// Protected (host only)
router.post("/", requireAuth, createEvent);
router.get("/me/myevents", requireAuth, getMyEvents);
router.put("/:id", requireAuth, updateEventById);
router.delete("/:id", requireAuth, deleteEvent);

export default router;
