# Books REST API 📚

This is a simple RESTful API built with **Node.js** and **Express** to manage a collection of books. It supports full **CRUD operations**.

---

## 📦 Features

- ✅ Get all books
- ✅ Get a book by ID
- ✅ Add a new book
- ✅ Update an existing book
- ✅ Delete a book

---

## 🚀 How to Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
node server.js
```

The server will start on:
```
http://localhost:3000
```

---

## 🔗 API Endpoints

### GET all books
```
GET /books
```

### GET a book by ID
```
GET /books/:id
```

### POST a new book
```
POST /books
Body:
{
  "title": "Book Title",
  "author": "Author Name"
}
```

### PUT (update) a book
```
PUT /books/:id
Body:
{
  "title": "Updated Title",
  "author": "Updated Author"
}
```

### DELETE a book
```
DELETE /books/:id
```

---

## 🧑 Author

**Sahil Wangade**  
Web Development Internship Task – Node.js REST API
**sahilwangade@gmail.com**