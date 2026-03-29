require('dotenv').config();
const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static files from this directory
app.use(express.static(__dirname));

// Route /api/* to serverless functions in api/
const ALLOWED_FNS = new Set(['chat', 'generate-proposal']);
app.all('/api/:fn', async (req, res) => {
  if (!ALLOWED_FNS.has(req.params.fn)) return res.status(404).end();
  try {
    const fn = require(path.join(__dirname, 'api', req.params.fn));
    await fn(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
