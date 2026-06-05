// Run this ONCE to add more events across Pakistan
// Command: node seedMoreEvents.js

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Event = require("./models/Event");

dotenv.config();

const moreEvents = [
  {
    title: "React.js Masterclass",
    description: "Deep dive into React.js including hooks, context API, Redux toolkit, and building production-ready applications. Suitable for developers with basic JavaScript knowledge who want to master frontend development.",
    date: new Date("2026-07-25"),
    time: "10:00 AM - 5:00 PM",
    venue: "NUST University, Islamabad",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    maxAttendees: 60,
  },
  {
    title: "Women in Tech Summit 2026",
    description: "Celebrating and empowering women in technology. Keynote speeches, panel discussions, mentorship sessions, and networking opportunities. Open to all genders who support diversity in tech.",
    date: new Date("2026-08-02"),
    time: "9:00 AM - 6:00 PM",
    venue: "Serena Hotel, Islamabad",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400",
    maxAttendees: 250,
  },
  {
    title: "Python for Data Science",
    description: "Learn Python programming for data analysis and visualization. Covers pandas, numpy, matplotlib, and introduction to machine learning with scikit-learn. Bring your laptop with Python installed.",
    date: new Date("2026-08-08"),
    time: "11:00 AM - 4:00 PM",
    venue: "IBA Karachi, Main Campus",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
    maxAttendees: 45,
  },
  {
    title: "Startup Pitch Night Lahore",
    description: "Watch 10 startups pitch their ideas to a panel of investors and VCs. Network with founders, investors, and fellow entrepreneurs. Great opportunity to learn what makes a winning pitch.",
    date: new Date("2026-08-12"),
    time: "7:00 PM - 10:00 PM",
    venue: "Packages Mall, Lahore",
    category: "Meetup",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400",
    maxAttendees: 120,
  },
  {
    title: "Cybersecurity Awareness Seminar",
    description: "Learn about common cyber threats, how to protect your data, and career opportunities in cybersecurity. Featuring live demonstrations of common attack vectors and defense strategies.",
    date: new Date("2026-08-18"),
    time: "2:00 PM - 5:30 PM",
    venue: "COMSATS University, Lahore",
    category: "Seminar",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
    maxAttendees: 150,
  },
  {
    title: "Mobile App Development Bootcamp",
    description: "3-day intensive bootcamp on building mobile apps using React Native. From setup to deployment on Google Play Store. Build a complete app by the end of this bootcamp.",
    date: new Date("2026-08-22"),
    time: "9:00 AM - 5:00 PM",
    venue: "Arfa Software Technology Park, Lahore",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
    maxAttendees: 40,
  },
  {
    title: "Freelancing Masterclass: Fiverr & Upwork",
    description: "Learn how to build a successful freelancing career on Fiverr and Upwork. Profile optimization, pricing strategies, client communication, and scaling your freelance business to 6 figures.",
    date: new Date("2026-08-28"),
    time: "3:00 PM - 7:00 PM",
    venue: "National Incubation Center, Islamabad",
    category: "Seminar",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400",
    maxAttendees: 100,
  },
  {
    title: "DevOps & Cloud Summit",
    description: "Full-day summit covering Docker, Kubernetes, CI/CD pipelines, AWS, and Azure. Hands-on labs included. Perfect for developers looking to transition into DevOps engineering.",
    date: new Date("2026-09-05"),
    time: "9:00 AM - 6:00 PM",
    venue: "Pearl Continental, Karachi",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
    maxAttendees: 200,
  },
  {
    title: "Hackathon: Smart City Solutions",
    description: "Build innovative technology solutions for smart cities. Challenges include traffic management, waste management, public safety, and citizen engagement. Teams of 3-5 members.",
    date: new Date("2026-09-12"),
    time: "10:00 AM (36 hours)",
    venue: "LUMS University, Lahore",
    category: "Hackathon",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400",
    maxAttendees: 100,
  },
  {
    title: "Digital Marketing Workshop",
    description: "Master SEO, social media marketing, Google Ads, and content strategy. Learn to build and execute digital marketing campaigns that drive real results for businesses.",
    date: new Date("2026-09-18"),
    time: "11:00 AM - 4:00 PM",
    venue: "Emporium Mall, Lahore",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    maxAttendees: 50,
  },
  {
    title: "Blockchain & Web3 Meetup",
    description: "Monthly meetup for blockchain enthusiasts. Discussions on DeFi, NFTs, smart contracts, and the future of decentralized applications. All experience levels welcome.",
    date: new Date("2026-09-22"),
    time: "6:00 PM - 9:00 PM",
    venue: "The Warehouse, Karachi",
    category: "Meetup",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400",
    maxAttendees: 70,
  },
  {
    title: "AI Art & Creative Technology",
    description: "Explore the intersection of AI and creativity. Learn about Midjourney, Stable Diffusion, and how AI is transforming design, music, and content creation. Hands-on creative session included.",
    date: new Date("2026-09-28"),
    time: "2:00 PM - 6:00 PM",
    venue: "Alhamra Art Center, Lahore",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400",
    maxAttendees: 60,
  },
];

const seedMoreEvents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const admin = await User.findOne({ role: "admin" });
    if (!admin) {
      console.log("❌ No admin user found! Run 'node seed.js' first.");
      process.exit(1);
    }

    const eventsWithAdmin = moreEvents.map((event) => ({
      ...event,
      createdBy: admin._id,
    }));

    await Event.insertMany(eventsWithAdmin);

    const totalEvents = await Event.countDocuments();
    console.log(`✅ ${moreEvents.length} new events added!`);
    console.log(`📊 Total events in database: ${totalEvents}`);
    console.log("");
    moreEvents.forEach((event, i) => {
      console.log(`   ${i + 1}. ${event.title} (${event.category}) — ${event.venue}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

seedMoreEvents();
