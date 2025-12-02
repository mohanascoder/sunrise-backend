import Property from "../models/Property.js";

/**
 * Create Property
 */
export const createProperty = async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get All Properties
 */
export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get Single Property
 */
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) return res.status(404).json({ error: "Property not found" });

    res.json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Update Property
 */
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) return res.status(404).json({ error: "Property not found" });

    await property.update(req.body);

    res.json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Delete Property
 */
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) return res.status(404).json({ error: "Property not found" });

    await property.destroy();

    res.json({ message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * ⭐ MVP Place Bid Logic (single model)
 */
export const placeBid = async (req, res) => {
  const { id } = req.params;
  const { user_id, name, amount } = req.body;

  try {
    const property = await Property.findByPk(id);

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    if (property.status !== "Active") {
      return res.status(400).json({ error: "Auction is not active" });
    }

    if (new Date() > new Date(property.ends_at)) {
      return res.status(400).json({ error: "Auction has ended" });
    }

    // Minimum bid logic
    const minRequired = property.current_price
      ? property.current_price + property.bid_increment
      : property.starting_price;

    if (amount < minRequired && property.current_price) {
      return res.status(400).json({
        error: `Bid too low. Minimum required: ${minRequired}`,
      });
    }

    // NEVER mutate SQLite JSON directly!
    const newBids = [
      ...(property.bids || []), // old bids
      {
        user_id,
        username: name,
        amount,
        time: new Date(),
      },
    ];

    // FORCE SQLite to update JSON
    property.set("bids", newBids);
    property.set("current_price", amount);
    property.set("highest_bidder_id", user_id);

    // IMPORTANT for SQLite JSON save
    await property.save({
      fields: ["bids", "current_price", "highest_bidder_id"],
    });

    // Reload fresh DB state
    await property.reload();

    return res.json({
      message: "Bid placed successfully",
      property,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
