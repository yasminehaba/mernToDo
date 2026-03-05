require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

const client = require("prom-client");

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});
// Connexion MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
// Route
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);
// Route test
app.get("/", (req, res) => {
  res.send("API MERN fonctionne 🚀");
});

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
