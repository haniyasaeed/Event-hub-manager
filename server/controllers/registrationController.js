const Registration = require("../models/Registration");
const Event = require("../models/Event");
const User = require("../models/User");

// @desc    Register for an event
// @route   POST /api/registrations
// @access  Private (logged-in users)
const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({ message: "Please provide an event ID" });
    }

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if already registered
    const alreadyRegistered = await Registration.findOne({
      user: req.user._id,
      event: eventId,
    });
    if (alreadyRegistered) {
      return res.status(400).json({ message: "You are already registered for this event" });
    }

    // Check if event is full
    const registrationCount = await Registration.countDocuments({
      event: eventId,
      status: "confirmed",
    });
    if (registrationCount >= event.maxAttendees) {
      return res.status(400).json({ message: "Sorry, this event is fully booked" });
    }

    // Create registration
    const registration = await Registration.create({
      user: req.user._id,
      event: eventId,
    });

    // Populate event details before sending response
    const populatedRegistration = await Registration.findById(registration._id)
      .populate("event", "title date time venue category image")
      .populate("user", "name email");

    res.status(201).json(populatedRegistration);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Cancel my registration
// @route   PUT /api/registrations/:id/cancel
// @access  Private (logged-in users)
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    // Make sure user owns this registration
    if (registration.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only cancel your own registrations" });
    }

    // Update status to cancelled
    registration.status = "cancelled";
    await registration.save();

    res.json({ message: "Registration cancelled successfully", registration });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get my registrations
// @route   GET /api/registrations/my
// @access  Private (logged-in users)
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user._id })
      .populate("event", "title date time venue category image maxAttendees")
      .sort({ createdAt: -1 }); // Newest first

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get all registrations for a specific event
// @route   GET /api/registrations/event/:eventId
// @access  Admin only
const getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .populate("user", "name email")
      .populate("event", "title date venue")
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get all registrations (admin view)
// @route   GET /api/registrations
// @access  Admin only
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("user", "name email")
      .populate("event", "title date venue category")
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get dashboard statistics (admin)
// @route   GET /api/registrations/stats
// @access  Admin only
const getDashboardStats = async (req, res) => {
  try {
    // Total counts
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalEvents = await Event.countDocuments();
    const totalRegistrations = await Registration.countDocuments({ status: "confirmed" });
    const cancelledRegistrations = await Registration.countDocuments({ status: "cancelled" });

    // Upcoming events count
    const upcomingEvents = await Event.countDocuments({
      date: { $gte: new Date() },
    });

    // Recent registrations (last 10)
    const recentRegistrations = await Registration.find()
      .populate("user", "name email")
      .populate("event", "title date")
      .sort({ createdAt: -1 })
      .limit(10);

    // Most popular events (most registrations)
    const popularEvents = await Registration.aggregate([
      { $match: { status: "confirmed" } },
      { $group: { _id: "$event", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    // Populate popular events with event details
    const populatedPopularEvents = await Event.populate(popularEvents, {
      path: "_id",
      select: "title category date venue",
    });

    res.json({
      totalUsers,
      totalEvents,
      totalRegistrations,
      cancelledRegistrations,
      upcomingEvents,
      recentRegistrations,
      popularEvents: populatedPopularEvents,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Check if user is registered for an event
// @route   GET /api/registrations/check/:eventId
// @access  Private
const checkRegistration = async (req, res) => {
  try {
    const registration = await Registration.findOne({
      user: req.user._id,
      event: req.params.eventId,
      status: "confirmed",
    });

    res.json({
      isRegistered: !!registration,
      registration: registration || null,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventRegistrations,
  getAllRegistrations,
  getDashboardStats,
  checkRegistration,
};
