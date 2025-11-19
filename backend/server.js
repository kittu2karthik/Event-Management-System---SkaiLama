const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");

const dbConnect = require("./utils/dbConnect");

dotenv.config({ path: "./config.env" });

const app = express();

// Middlewares
app.use(express.json());
app.use(morgan("dev"));

dbConnect();

const PORT = process.env.PORT || 3000;

// For Testing
app.get("/test", (req, res) => {
  res.json({ message: "API Working" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}...`);
});
