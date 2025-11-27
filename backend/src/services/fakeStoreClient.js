const fetch = require('node-fetch');

const BASE_URL = 'https://fakestoreapi.com';

async function handleResponse(response) {
  if (!response.ok) {
    const message = `Fake Store API error: ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

async function getAllProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`);
    return handleResponse(res);
  } catch (err) {
    if (!err.status) {
      err.code = err.code || 'NETWORK_ERROR';
    }
    throw err;
  }
}

async function getProductById(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    return handleResponse(res);
  } catch (err) {
    if (!err.status) {
      err.code = err.code || 'NETWORK_ERROR';
    }
    throw err;
  }
}

async function getCategories() {
  try {
    const res = await fetch(`${BASE_URL}/products/categories`);
    return handleResponse(res);
  } catch (err) {
    if (!err.status) {
      err.code = err.code || 'NETWORK_ERROR';
    }
    throw err;
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  getCategories,
};
