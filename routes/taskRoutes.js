const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// CREATE TASK
router.post("/", async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET TASK + POPULATE USER
router.get("/", async (req, res) => {
  const tasks = await Task.find().populate("userId");
  res.json(tasks);
});

module.exports = router;