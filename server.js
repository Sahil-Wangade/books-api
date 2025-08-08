// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory array to store books
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Atomic Habits", author: "James Clear" }
];
// track next id
let nextId = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;

/* ---------------------------
   Routes: CRUD for /books
   --------------------------- */

// GET /books - return all books
app.get('/books', (req, res) => {
  res.json(books);
});

// GET /books/:id - (optional) get one book
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

// POST /books - add a new book
// Body expected: { "title": "...", "author": "..." }
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }
  const newBook = { id: nextId++, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - update a book by id
// Body may include: { "title": "...", "author": "..." }
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });

  // update fields if provided
  if (title !== undefined) books[index].title = title;
  if (author !== undefined) books[index].author = author;

  res.json(books[index]);
});

// DELETE /books/:id - remove a book
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });

  books.splice(index, 1);
  res.status(204).send(); // 204 No Content
});

/* ---------------------------
   Start server
   --------------------------- */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
