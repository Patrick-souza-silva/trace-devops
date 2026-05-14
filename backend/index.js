const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

app.post('/order', async (req, res) => {
  try {
    const inventoryResponse = await axios.post('http://127.0.0.1:3001/validate', {
      items: req.body.items,
    });

    res.json({
      status: 'Order processed successfully',
      gateway: 'OK',
      inventory: inventoryResponse.data
    });
  } catch (error) {
    res.status(500).json({
      status: 'Error',
      message: error.message
    });
  }
});

const PORT = 3000;
const server = app.listen(PORT, () => {
  console.log(`Backend Gateway running on http://127.0.0.1:${PORT}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`);
  }
  process.exit(1);
});
