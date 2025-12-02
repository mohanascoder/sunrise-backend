import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcryptjs";
import sequelize from "../config/db.js";
import User from "../models/User.js";
import Property from "../models/Property.js";
import { v4 as uuidv4 } from "uuid";

async function seedData() {
  try {
    console.log("🔄 Connecting to DB...");
    await sequelize.authenticate();
    console.log("✅ DB connected");

    console.log("🧨 Clearing existing data...");
    await User.destroy({ where: {} });

    // -----------------------------------
    // 8 USERS
    // -----------------------------------

    const users = [
      {
        id: uuidv4(),
        name: "Admin User",
        email: "admin@gmail.com",
        password: await bcrypt.hash("123456", 10),
        role: "admin",
        isVerified: true,
      },
    ];

    await User.bulkCreate(users);
    console.log("Admin User created");

    console.log("🌱 Seeder completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeder error:", err);
    process.exit(1);
  }
}

seedData();
