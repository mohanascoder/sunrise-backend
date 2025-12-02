import sequelize from "../config/db.js";
import User from "./User.js";
import Property from "./Property.js";

await sequelize.sync({ alter: true });

export { sequelize, User, Property };
