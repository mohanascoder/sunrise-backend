import Property from "../models/Property.js";

// ---------------------------------
// CREATE PROPERTY
// ---------------------------------
export const createProperty = async (req, res) => {
  try {
    const property = await Property.create({
      ...req.body,
      bids: [], // ensure bids array exists
    });

    res.status(201).json({ success: true, property });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ---------------------------------
// GET ALL PROPERTIES
// ---------------------------------
export const getProperties = async (req, res) => {
  try {
    const properties = await Property.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({ success: true, properties });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ---------------------------------
// GET A SINGLE PROPERTY
// ---------------------------------
export const getProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property)
      return res
        .status(404)
        .json({ success: false, error: "Property not found" });

    res.json({ success: true, property });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ---------------------------------
// UPDATE PROPERTY
// ---------------------------------
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property)
      return res
        .status(404)
        .json({ success: false, error: "Property not found" });

    await property.update(req.body);

    res.json({ success: true, property });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ---------------------------------
// DELETE PROPERTY
// ---------------------------------
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property)
      return res
        .status(404)
        .json({ success: false, error: "Property not found" });

    await property.destroy();

    res.json({ success: true, message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ---------------------------------
// PLACE BID — JSON BIDS ARRAY
// ---------------------------------
export const placeBid = async (req, res) => {
  try {
    const { amount, user_id } = req.body;
    const { id } = req.params;

    const property = await Property.findByPk(id);

    if (!property)
      return res
        .status(404)
        .json({ success: false, error: "Property not found" });

    // Auction ended?
    if (new Date(property.ends_at) < new Date()) {
      return res
        .status(400)
        .json({ success: false, error: "Auction has ended" });
    }

    // Determine minimum required bid
    const currentPrice = property.pending_price || property.initial_price;
    const minRequired = currentPrice + property.bid_increment;

    if (amount < minRequired) {
      return res.status(400).json({
        success: false,
        error: `Minimum bid required is ${minRequired}`,
      });
    }

    // Add bid to JSON array
    const bids = property.bids || [];
    const newBid = {
      user_id,
      amount,
      timestamp: new Date().toISOString(),
    };

    bids.push(newBid);

    // Update property price + bids
    property.pending_price = amount;
    property.bids = bids;

    await property.save();

    return res.json({
      success: true,
      message: "Bid placed successfully",
      new_price: amount,
      bids,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
