require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');

const app = express();
const pool = new Pool(); // reads the PG values from .env

app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) FROM scans');
    res.json({ status: 'ok', scans: Number(result.rows[0].count) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'error', message: 'Database query failed' });
  }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));