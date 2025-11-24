const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { books } = require('./data/books');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

// in-memory users: { username: password }
const users = {};

// auth middleware
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization || '';
  const [type, token] = auth.split(' ');
  if (type !== 'Bearer' || !token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { username }
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Task 1
app.get('/books', (req, res) => res.json(Object.values(books)));

// Task 2
app.get('/books/isbn/:isbn', (req, res) => {
  const b = books[req.params.isbn];
  if (!b) return res.status(404).json({ error: 'Book not found' });
  res.json(b);
});

// Task 3
app.get('/books/author/:author', (req, res) => {
  const author = decodeURIComponent(req.params.author).toLowerCase();
  const list = Object.values(books).filter(b => b.author.toLowerCase().includes(author));
  res.json(list);
});

// Task 4
app.get('/books/title/:title', (req, res) => {
  const title = decodeURIComponent(req.params.title).toLowerCase();
  const list = Object.values(books).filter(b => b.title.toLowerCase().includes(title));
  res.json(list);
});

// Task 5
app.get('/books/review/:isbn', (req, res) => {
  const b = books[req.params.isbn];
  if (!b) return res.status(404).json({ error: 'Book not found' });
  res.json({ isbn: b.isbn, title: b.title, reviews: b.reviews });
});

// Task 6
app.post('/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  if (users[username]) return res.status(409).json({ error: 'user already exists' });
  users[username] = password;
  res.json({ message: 'registered', user: username });
});

// Task 7
app.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  if (users[username] !== password) return res.status(401).json({ error: 'invalid credentials' });
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '2h' });
  res.json({ token });
});

// Task 8
app.put('/auth/review/:isbn', authMiddleware, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body || {};
  const b = books[isbn];
  if (!b) return res.status(404).json({ error: 'Book not found' });
  if (!review) return res.status(400).json({ error: 'review required' });
  b.reviews[req.user.username] = review;
  res.json({ message: 'review saved', isbn, by: req.user.username, review });
});

// Task 9
app.delete('/auth/review/:isbn', authMiddleware, (req, res) => {
  const { isbn } = req.params;
  const b = books[isbn];
  if (!b) return res.status(404).json({ error: 'Book not found' });
  if (!b.reviews[req.user.username]) return res.status(404).json({ error: 'no review by this user' });
  delete b.reviews[req.user.username];
  res.json({ message: 'review deleted', isbn, by: req.user.username });
});

app.get('/', (req,res)=> res.send('Books Shop API running. See /books'));

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
