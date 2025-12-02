import express from "express";
import {
  createProperty,
  getAllProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  placeBid,
} from "../controllers/propertyController.js";

const router = express.Router();

router.post("/", createProperty);
router.get("/", getAllProperties);
router.get("/:id", getPropertyById);
router.put("/:id", updateProperty);
router.delete("/:id", deleteProperty);

// ⭐ Bid route
router.post("/:id/bid", placeBid);

export default router;
