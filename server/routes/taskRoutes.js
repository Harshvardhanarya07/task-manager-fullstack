const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// ADD
router.post("/", async (req, res) => {
  const newTask = new Task({ title: req.body.title });
  await newTask.save();
  res.json(newTask);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

// TOGGLE + EDIT
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (req.body && req.body.title !== undefined) {
    task.title = req.body.title; // edit
  } else {
    task.completed = !task.completed; // toggle
  }

  await task.save();
  res.json(task);
});

module.exports = router;
