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
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: DataTypes.TEXT,
    address: DataTypes.STRING,
    image_url: DataTypes.STRING,

    // Auction details
    starting_price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },

    current_price: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },

    bid_increment: {
      type: DataTypes.FLOAT,
      defaultValue: 1000,
    },

    ends_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("Active", "Ended"),
      defaultValue: "Active",
    },

    highest_bidder_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    // ⭐ All bids saved here — MVP friendly
    bids: {
      type: DataTypes.JSON, // array of { user_id, amount, time }
      defaultValue: [],
    },

    // Owner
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
