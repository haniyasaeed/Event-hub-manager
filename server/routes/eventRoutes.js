const express = require("express");
const router = express.Router();
const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventStats,
} = require("../controllers/eventController");
const { protect, adminOnly } = require("../middleware/auth");

// IMPORTANT: /stats must come BEFORE /:id, otherwise "stats" is treated as an ID
// GET /api/events/stats — Dashboard stats (admin only)
router.get("/stats", protect, adminOnly, getEventStats);

// GET /api/events — Get all events (public)
router.get("/", getEvents);

// GET /api/events/:id — Get single event (public)
router.get("/:id", getEventById);

// POST /api/events — Create event (admin only)
router.post("/", protect, adminOnly, createEvent);

// PUT /api/events/:id — Update event (admin only)
router.put("/:id", protect, adminOnly, updateEvent);

// DELETE /api/events/:id — Delete event (admin only)
router.delete("/:id", protect, adminOnly, deleteEvent);

module.exports = router;
