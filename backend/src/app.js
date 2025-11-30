const express = require("express");
const cors = require("cors");
const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const stressRoutes = require("./routes/stress.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/stress", stressRoutes);

// Plus tard :
// app.use("/api/auth", require("./routes/auth.routes"));
// app.use("/api/stress", require("./routes/stress.routes"));
// app.use("/api/events", require("./routes/events.routes"));
// app.use("/api/forum", require("./routes/forum.routes"));

module.exports = app;