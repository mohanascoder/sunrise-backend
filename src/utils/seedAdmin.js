import dotenv from "dotenv";
dotenv.config();
import sequelize from "../config/database.js"; // your Sequelize instance
import User from "../models/User.js";
import bcrypt from "bcryptjs";

const run = async () => {
  try {
    // Test DB connection
    await sequelize.authenticate();
    console.log("Database connected");

    // Sync models (optional, only if tables not created yet)
    await sequelize.sync();

    const existing = await User.findOne({
      where: { email: "admin@sunrise.in" },
    });
    if (existing) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashed = await bcrypt.hash("Admin@1234", 10);
    const admin = await User.create({
      name: "Sunrise Admin",
      email: "admin@sunrise.in",
      password: hashed,
      role: "admin",
      isVerified: true,
    });

    console.log("Admin created:", admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
