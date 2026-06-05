const Event = require("../models/Event");

// @desc    Create a new event
// @route   POST /api/events
// @access  Admin only
const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, venue, category, image, maxAttendees } = req.body;

    // Check required fields
    if (!title || !description || !date || !time || !venue) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    // Create event with admin's ID
    const event = await Event.create({
      title,
      description,
      date,
      time,
      venue,
      category: category || "Other",
      image: image || "https://via.placeholder.com/400x200?text=Event+Image",
      maxAttendees: maxAttendees || 100,
      createdBy: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get all events (with optional filters)
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
  try {
    const { category, search } = req.query;

    // Build filter object
    let filter = {};

    // Filter by category if provided
    if (category && category !== "All") {
      filter.category = category;
    }

    // Search by title if provided
    if (search) {
      filter.title = { $regex: search, $options: "i" }; // Case-insensitive search
    }

    // Get events sorted by date (newest first)
    const events = await Event.find(filter)
      .populate("createdBy", "name email") // Show who created it
      .sort({ date: 1 }); // Sort by event date (upcoming first)

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("createdBy", "name email");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Admin only
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Update the event with new data
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Return updated doc + validate
    );

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Admin only
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get event statistics (for admin dashboard)
// @route   GET /api/events/stats
// @access  Admin only
const getEventStats = async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();

    // Count events by category
    const categoryStats = await Event.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Count upcoming events (date is in the future)
    const upcomingEvents = await Event.countDocuments({
      date: { $gte: new Date() },
    });

    // Count past events
    const pastEvents = await Event.countDocuments({
      date: { $lt: new Date() },
    });

    res.json({
      totalEvents,
      upcomingEvents,
      pastEvents,
      categoryStats,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventStats,
};
