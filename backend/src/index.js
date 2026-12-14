require('dotenv').config();

const express = require('express');
const cors = require('cors');
const prisma = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Sprawdzenie, czy API działa i ma połączenie z bazą danych.
app.get('/api/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Brak połączenia z bazą:', error.message);
    res.status(500).json({ status: 'error', database: 'disconnected' });
  }
});

app.use('/api/categories', require('./routes/categories'));
app.use('/api/products', require('./routes/products'));

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Nie ma takiego endpointu' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Błąd serwera' });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API szafiarni działa: http://localhost:${PORT}/api/health`);
});
