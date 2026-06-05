const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter event title"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please enter event description"],
    },
    date: {
      type: Date,
      required: [true, "Please enter event date"],
    },
    time: {
      type: String,
      required: [true, "Please enter event time"],
    },
    venue: {
      type: String,
      required: [true, "Please enter event venue"],
    },
    category: {
      type: String,
      enum: ["Workshop", "Seminar", "Meetup", "Hackathon", "Conference", "Other"],
      default: "Other",
    },
    image: {
      type: String,
      default: "https://via.placeholder.com/400x200?text=Event+Image",
    },
    maxAttendees: {
      type: Number,
      default: 100,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Event", eventSchema);
