const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
// Lets the React frontend call this API from its own domain
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// Schema: the shape of a book
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number },
  available: { type: Boolean, default: true },
});

// Model: used to read and write books in the database
const Book = mongoose.model("Book", bookSchema);

// GET health check, used by the CI test
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// GET all books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// GET one book by title
app.get("/books/:title", async (req, res) => {
  const book = await Book.findOne({ title: req.params.title });
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json(book);
});

// POST a new book
app.post("/books", async (req, res) => {
  const { title, author, year } = req.body ?? {};
  if (!title || !author) {
    return res.sendStatus(400);
  }
  const book = await Book.create({ title, author, year });
  res.status(201).json(book);
});

// DELETE a book by title
app.delete("/books/:title", async (req, res) => {
  const result = await Book.deleteOne({ title: req.params.title });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json({ message: "Book deleted successfully" });
});

module.exports = app;
