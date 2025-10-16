const express = require("express");
const { todoModel } = require("../models/todoModel");

const todolistRouter = express.Router();

todolistRouter.post("/", async (req, res) => {
  const { authorId, todoName } = req.body;
  try {
    await todoModel.create({ authorId, todoName });
    return res.status(201).json({ message: "task added" });
  } catch (error) {
    return res.status(400).json({ message: error });
  }
});

todolistRouter.get("/", async (req, res) => {
  const { authorId } = req.body;
  try {
    let todolistData = await todoModel.find({ authorId });
    return res.status(200).json({ message: todolistData });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

module.exports = { todolistRouter };
