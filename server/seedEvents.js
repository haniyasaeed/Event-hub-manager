// Run this ONCE to add sample events to your database
// Command: node seedEvents.js

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Event = require("./models/Event");

dotenv.config();

const sampleEvents = [
  {
    title: "Web Development Bootcamp 2026",
    description:
      "A 3-day intensive bootcamp covering HTML, CSS, JavaScript, React, and Node.js. Perfect for beginners who want to kickstart their web development journey. Includes hands-on projects and mentorship from industry professionals.",
    date: new Date("2026-06-15"),
    time: "10:00 AM - 4:00 PM",
    venue: "Tech Hub Lahore, Gulberg III",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400",
    maxAttendees: 50,
  },
  {
    title: "AI & Machine Learning Seminar",
    description:
      "Learn about the latest trends in Artificial Intelligence and Machine Learning. Industry experts will share their insights on how AI is transforming businesses and what skills you need to stay ahead in 2026.",
    date: new Date("2026-06-20"),
    time: "2:00 PM - 5:00 PM",
    venue: "LUMS University, Auditorium A",
    category: "Seminar",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400",
    maxAttendees: 200,
  },
  {
    title: "Lahore Developers Meetup",
    description:
      "Monthly meetup for developers in Lahore. Network with fellow developers, share your projects, get feedback, and learn from each other. All skill levels welcome — from beginners to senior engineers.",
    date: new Date("2026-06-25"),
    time: "6:00 PM - 9:00 PM",
    venue: "Arfa Software Technology Park",
    category: "Meetup",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
    maxAttendees: 80,
  },
  {
    title: "Hackathon: Build for Pakistan",
    description:
      "48-hour hackathon focused on solving local problems with technology. Teams of 3-5 will compete to build innovative solutions for education, healthcare, and civic engagement. Amazing prizes worth PKR 500,000!",
    date: new Date("2026-07-05"),
    time: "9:00 AM (48 hours)",
    venue: "FAST University, Lahore Campus",
    category: "Hackathon",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400",
    maxAttendees: 150,
  },
  {
    title: "Cloud Computing Conference 2026",
    description:
      "Annual conference on cloud computing featuring talks from AWS, Azure, and Google Cloud experts. Learn about serverless architecture, DevOps best practices, and cloud security. Lunch and networking included.",
    date: new Date("2026-07-15"),
    time: "9:00 AM - 6:00 PM",
    venue: "Pearl Continental Hotel, Lahore",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400",
    maxAttendees: 300,
  },
  {
    title: "UI/UX Design Workshop",
    description:
      "Hands-on workshop teaching Figma, design principles, user research, and prototyping. You will design a complete mobile app from scratch by the end of this workshop. Bring your own laptop.",
    date: new Date("2026-07-20"),
    time: "11:00 AM - 5:00 PM",
    venue: "Plan9 Incubation Center, Lahore",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    maxAttendees: 40,
  },
];

const seedEvents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Find admin user
    const admin = await User.findOne({ role: "admin" });
    if (!admin) {
      console.log("❌ No admin user found! Run 'node seed.js' first.");
      process.exit(1);
    }

    // Check if events already exist
    const eventCount = await Event.countDocuments();
    if (eventCount > 0) {
      console.log(`⚠️  ${eventCount} events already exist. Skipping seed.`);
      process.exit(0);
    }

    // Add admin's ID to each event
    const eventsWithAdmin = sampleEvents.map((event) => ({
      ...event,
      createdBy: admin._id,
    }));

    // Insert all events
    await Event.insertMany(eventsWithAdmin);

    console.log(`✅ ${sampleEvents.length} sample events created successfully!`);
    console.log("");
    sampleEvents.forEach((event, i) => {
      console.log(`   ${i + 1}. ${event.title} (${event.category})`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

seedEvents();
