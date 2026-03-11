const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));

app.get("/api/stats", (req, res) => {
  res.json({
    users: 124,
    sales: 87,
    revenue: 4300,
  });
});

app.get("/dashboards", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboards.html"));
});

app.get("/analytics", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "analytics.html"));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "error.html"));
});

app.listen(3000, () => {
  console.log("Server running http://localhost:3000");
});
