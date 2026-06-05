const express = require("express");
const router = express.Router();
const {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventRegistrations,
  getAllRegistrations,
  getDashboardStats,
  checkRegistration,
} = require("../controllers/registrationController");
const { protect, adminOnly } = require("../middleware/auth");

// All registration routes require login
// IMPORTANT: Specific routes must come BEFORE dynamic :id routes

// GET /api/registrations/stats — Dashboard stats (admin only)
router.get("/stats", protect, adminOnly, getDashboardStats);

// GET /api/registrations/my — Get my registrations
router.get("/my", protect, getMyRegistrations);

// GET /api/registrations/check/:eventId — Check if I'm registered
router.get("/check/:eventId", protect, checkRegistration);

// GET /api/registrations/event/:eventId — Get registrations for an event (admin)
router.get("/event/:eventId", protect, adminOnly, getEventRegistrations);

// GET /api/registrations — Get all registrations (admin)
router.get("/", protect, adminOnly, getAllRegistrations);

// POST /api/registrations — Register for an event
router.post("/", protect, registerForEvent);

// PUT /api/registrations/:id/cancel — Cancel my registration
router.put("/:id/cancel", protect, cancelRegistration);

module.exports = router;
