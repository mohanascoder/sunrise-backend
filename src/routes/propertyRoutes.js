import express from "express";
import {
  createProperty,
  getProperties,
  getProperty,
  updateProperty,
  deleteProperty,
  placeBid,
} from "../controllers/propertyController.js";

const router = express.Router();

// Property CRUD
router.post("/", createProperty);
router.get("/", getProperties);
router.get("/:id", getProperty);
router.put("/:id", updateProperty);
router.delete("/:id", deleteProperty);

// Bidding
router.post("/:id/bid", placeBid);

export default router;
