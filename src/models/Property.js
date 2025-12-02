import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Property = sequelize.define(
  "Property",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    // Basic info
    title: DataTypes.STRING,
    subtitle: DataTypes.TEXT,
    description: DataTypes.TEXT("long"),
    property_type: DataTypes.STRING,
    building_year: DataTypes.INTEGER,
    units: {
      type: DataTypes.STRING,
      defaultValue: "sqft",
    },

    // House details
    bedrooms: DataTypes.INTEGER,
    bathrooms: DataTypes.INTEGER,
    car_spaces: DataTypes.INTEGER,
    house_area: DataTypes.FLOAT,
    lot_area: DataTypes.FLOAT,

    // Address (flattened)
    address: DataTypes.STRING,
    country: DataTypes.STRING,
    state: DataTypes.STRING,
    state_abbreviation: DataTypes.STRING,
    city: DataTypes.STRING,
    street_name: DataTypes.STRING,
    house_number: DataTypes.STRING,
    postcode: DataTypes.STRING,

    // Auction info
    initial_price: DataTypes.FLOAT,
    currency: {
      type: DataTypes.STRING,
      defaultValue: "usd",
    },
    bid_increment: {
      type: DataTypes.FLOAT,
      defaultValue: 1000,
    },
    ends_at: DataTypes.DATE,
    status: {
      type: DataTypes.ENUM("Upcoming", "Active", "Ended", "Sold"),
      defaultValue: "Upcoming",
    },
    pending_price: DataTypes.FLOAT,
    bids: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },

    sold_price: DataTypes.FLOAT,

    buyers_premium: {
      type: DataTypes.FLOAT,
      defaultValue: 3,
    },

    // Media
    property_pictures: {
      type: DataTypes.JSON, // array of { url, key, filename }
      allowNull: true,
    },

    videos: {
      type: DataTypes.JSON, // array of URLs
      allowNull: true,
    },

    // Extra fields
    location: {
      type: DataTypes.JSON, // lat/lng or NULL
      allowNull: true,
    },

    views: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    is_visible: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },

    auto_bid: {
      type: DataTypes.JSON,
      allowNull: true,
    },

    // belongs to listing agent (user)
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    tableName: "properties",
    timestamps: true,
  }
);

export default Property;
