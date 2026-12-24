require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "TaskFlow server is running" });
});
app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.use("/api/auth", require("./routes/auth"));
app.get("/api/me", require("./middleware/auth"), (req, res) => {
  res.json({ userId: req.user.id });
});
app.use("/api/projects", require("./routes/projects"));
app.use("/api/projects/:projectId/tasks", require("./routes/tasks"));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));