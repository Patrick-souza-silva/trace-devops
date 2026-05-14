const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

app.post('/validate', async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 100));

  res.json({
    valid: true,
    message: 'Inventory items available',
    timestamp: new Date().toISOString()
  });
});

const PORT = 3001;
const server = app.listen(PORT, () => {
  console.log(`Inventory Service running on http://127.0.0.1:${PORT}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`);
  }
  process.exit(1);
});
