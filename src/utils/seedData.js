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
    await Property.destroy({ where: {} });
    await User.destroy({ where: {} });

    // -----------------------------------
    // 8 USERS
    // -----------------------------------

    const users = [
      {
        id: uuidv4(),
        name: "Mohan krishna",
        email: "mohan@gmail.com",
        password: await bcrypt.hash("123456", 10),
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Bob Smith",
        email: "bob@example.com",
        password: "hashedpassword2",
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Charlie Brown",
        email: "charlie@example.com",
        password: "hashedpassword3",
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Daniel Adams",
        email: "daniel@example.com",
        password: "hashedpassword4",
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Emily Davis",
        email: "emily@example.com",
        password: "hashedpassword5",
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Frank Miller",
        email: "frank@example.com",
        password: "hashedpassword6",
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Grace Lee",
        email: "grace@example.com",
        password: "hashedpassword7",
        role: "user",
        isVerified: true,
      },
      {
        id: uuidv4(),
        name: "Henry Wilson",
        email: "henry@example.com",
        password: "hashedpassword8",
        role: "admin",
        isVerified: true,
      },
    ];

    await User.bulkCreate(users);
    console.log("👤 8 Users created");

    // -----------------------------------
    // 8 PROPERTIES
    // -----------------------------------

    const properties = users.map((user, i) => ({
      id: uuidv4(),
      title: `Property #${i + 1} — Modern Home`,
      subtitle: `Beautiful modern house in city #${i + 1}`,
      description: `<p>This is a test property #${i + 1} with modern features.</p>`,

      property_type: "House",
      building_year: 2000 + i,
      units: "sqft",
      bedrooms: 2 + (i % 4),
      bathrooms: 1 + (i % 3),
      car_spaces: Math.floor(Math.random() * 3),
      house_area: 1200 + i * 50,
      lot_area: 3000 + i * 100,

      // address
      address: `Street ${i + 10}`,
      country: "USA",
      state: "CA",
      state_abbreviation: "CA",
      city: `City-${i + 1}`,
      street_name: `Street-${i + 10}`,
      house_number: `${100 + i}`,
      postcode: `9000${i}`,

      // Auction info
      initial_price: 100000 + i * 20000,
      currency: "usd",
      bid_increment: 1000,
      pending_price: 100000 + i * 20000 + 5000,
      sold_price: null,
      ends_at: new Date(Date.now() + 1000 * 60 * (30 + i * 10)),
      status: i % 2 === 0 ? "Active" : "Upcoming",

      // bids JSON
      bids: [
        {
          id: uuidv4(),
          created_at: new Date().toISOString(),
          price: {
            value: 100000 + i * 20000 + 2000,
            currency: "usd",
          },
          buyer: {
            id: user.id,
            first_name: user.name.split(" ")[0],
            last_name: user.name.split(" ")[1] || "",
          },
          is_next_void: false,
          is_voided: false,
        },
      ],

      buyers_premium: 3,
      views: 50 + i * 10,

      // media
      property_pictures: [
        {
          url: `https://picsum.photos/seed/pro${i}/600/400`,
          key: `property_${i}`,
          filename: `pic_${i}.jpg`,
        },
      ],

      videos: [],
      location: { lat: 37.77 + i * 0.01, lng: -122.41 - i * 0.01 },
      is_visible: true,
      auto_bid: null,

      user_id: user.id,
    }));

    await Property.bulkCreate(properties);

    console.log("🏠 8 Properties created");

    console.log("🌱 Seeder completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeder error:", err);
    process.exit(1);
  }
}

seedData();
