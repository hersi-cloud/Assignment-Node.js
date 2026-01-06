const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const studentRoutes = require("./routes/students.routes");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Student Management API is running 🚀");
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

const pool = require("./db");

pool.query("SELECT 1")
  .then(() => {
    console.log("✅ Database connected successfully");
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err.message);
  });
  const path = require("path");
app.use(express.static(path.join(__dirname, ".."))); // root folder