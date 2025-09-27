import mongoose from "mongoose";
import bcrypt from "bcrypt";
import config from "config";
import User from "../models/Users.js";
import Admin from "../models/Admins.js";

// Get DB URI from config
const DB_URI = config.get("DB_URI");

// Connect to MongoDB
mongoose.connect(DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected for seeding"))
.catch((err) => console.error("MongoDB connection error:", err));

const seedData = async () => {
  try {
    // Clear old data
    await User.deleteMany({});
    await Admin.deleteMany({});

    const hashedPassword = await bcrypt.hash("Test@123", 10);

    // Create User
    const user = await User.create({
      uid: 1,
      fullName: "Test User",
      displayName: "TestUser",
      email: "test@example.com",
      phone: "1234567890",
      role: "user",
      title: "Developer",
      password: hashedPassword,
      projects: [
        {
          uid: "p1",
          projectName: "Project Alpha",
          description: "First test project",
          status: "active",
          createdBy: "Test User",
          assignedTo: "Test User",
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 7 * 86400000).toISOString(),
        },
        {
          uid: "p2",
          projectName: "Project Beta",
          description: "Second test project",
          status: "active",
          createdBy: "Test User",
          assignedTo: "Test User",
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 14 * 86400000).toISOString(),
        },
      ],
    });

    // Create Admin
    const admin = await Admin.create({
      uid: 1,
      fullName: "Admin User",
      displayName: "Admin",
      email: "admin@example.com",
      phone: "9876543210",
      role: "admin",
      title: "Manager",
      password: hashedPassword,
      projects: [
        {
          uid: "p3",
          projectName: "Admin Project",
          description: "Admin test project",
          status: "active",
          createdBy: "Admin User",
          assignedTo: "Admin User",
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 10 * 86400000).toISOString(),
        },
      ],
    });

    console.log("✅ Seed data inserted successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedData();
