const express = require("express");
const pool = require("../db");
const auth = require("../middleware/auth");

const router = express.Router({ mergeParams: true });
router.use(auth);

// allow only the project owner
router.use(async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT id FROM projects WHERE id = $1 AND owner_id = $2",
      [req.params.projectId, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/", async (req, res) => {
  const { title, description } = req.body || {};

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO tasks (project_id, title, description, position)
       VALUES ($1, $2, $3,
         (SELECT COALESCE(MAX(position), 0) + 1 FROM tasks
          WHERE project_id = $1 AND status = 'todo'))
       RETURNING *`,
      [req.params.projectId, title, description || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE project_id = $1 ORDER BY position",
      [req.params.projectId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});
router.patch("/:taskId", async (req, res) => {
  const { title, description, status, position } = req.body || {};

  if (status && !["todo", "in_progress", "done"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  try {
    const result = await pool.query(
      `UPDATE tasks SET
         title = COALESCE($1, title),
         description = COALESCE($2, description),
         status = COALESCE($3, status),
         position = COALESCE($4, position)
       WHERE id = $5 AND project_id = $6
       RETURNING *`,
      [title, description, status, position, req.params.taskId, req.params.projectId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.delete("/:taskId", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 AND project_id = $2 RETURNING id",
      [req.params.taskId, req.params.projectId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});
module.exports = router;