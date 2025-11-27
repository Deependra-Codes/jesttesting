const express = require('express');
const fakeStoreClient = require('../services/fakeStoreClient');

const router = express.Router();

function sendUpstreamError(err, res) {
  if (err && typeof err.status === 'number') {
    const status = err.status;
    const message = err.message || 'Upstream service error';

    if (status === 404) {
      return res.status(404).json({ error: message || 'Product not found' });
    }

    return res.status(status).json({ error: message });
  }

  if (err && err.code === 'NETWORK_ERROR') {
    return res.status(503).json({ error: err.message || 'Upstream service unavailable' });
  }

  return res.status(502).json({ error: 'Bad gateway' });
}

router.get('/products', async (req, res) => {
  try {
    const products = await fakeStoreClient.getAllProducts();
    res.json(products);
  } catch (err) {
    sendUpstreamError(err, res);
  }
});

router.get('/products/:id', async (req, res) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'Product id must be a numeric value' });
  }

  try {
    const product = await fakeStoreClient.getProductById(id);
    res.json(product);
  } catch (err) {
    sendUpstreamError(err, res);
  }
});

router.get('/categories', async (req, res) => {
  try {
    const categories = await fakeStoreClient.getCategories();
    res.json(categories);
  } catch (err) {
    sendUpstreamError(err, res);
  }
});

module.exports = router;
