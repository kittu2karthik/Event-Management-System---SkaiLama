const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    const DB = process.env.MONGO_URI.replace(
      "<PASSWORD>",
      process.env.MONGO_PASSWORD
    );

    await mongoose.connect(DB);
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = dbConnect;
