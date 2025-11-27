const express = require('express');
const cors = require('cors');
const productsRouter = require('./routes/products');

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api', productsRouter);

  // Fallback 404 for unmatched routes
  app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Error handler (should rarely be hit because routes handle most errors)
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    console.error(err); // For debugging
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

module.exports = createApp;
