const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// Basic test route
app.get('/api/status', (req, res) => {
  res.json({ status: 'Backend server running' });
});

// TODO: Add authentication, role-based access control, and API routes

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
