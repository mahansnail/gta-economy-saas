const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ======================
// Middleware
// ======================
app.use(cors());
app.use(express.json());

// ======================
// Request Logger (باید بالا باشه)
// ======================
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ======================
// Routes
// ======================
const dashboardRoutes = require("./src/routes/dashboard");
const playersRoutes = require("./src/routes/players");
const gangsRoutes = require("./src/routes/gangs");
const serversRoutes = require("./src/routes/servers");
const ranksRoutes = require("./src/routes/ranks");
const activitiesRoutes = require("./src/routes/activities");
const vehicleFinesRoutes = require("./src/routes/vehicleFines");

// ======================
// API Mount
// ======================
app.use("/dashboard", dashboardRoutes);
app.use("/players", playersRoutes);
app.use("/gangs", gangsRoutes);
app.use("/servers", serversRoutes);
app.use("/ranks", ranksRoutes);
app.use("/activities", activitiesRoutes);
app.use("/vehicle-fines", vehicleFinesRoutes);

// ======================
// Test Routes
// ======================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get("/test", (req, res) => {
  res.send("TEST OK");
});

app.get("/me", (req, res) => {
  res.json({
    name: "Mahan",
    status: "backend alive",
    time: new Date(),
  });
});

// ======================
// Global Error Handler (آخرین خط همیشه)
// ======================
const errorHandler = require("./src/middleware/errorHandler");
app.use(errorHandler);

// ======================
// Start Server
// ======================
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});