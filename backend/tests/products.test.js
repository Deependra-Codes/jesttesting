const request = require('supertest');
const createApp = require('../src/app');
const fakeStoreClient = require('../src/services/fakeStoreClient');

jest.mock('../src/services/fakeStoreClient');

describe('Products API', () => {
  let app;

  beforeAll(() => {
    app = createApp();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('GET /api/products returns product list', async () => {
    const mockProducts = [{ id: 1, title: 'A', price: 9.99 }];
    fakeStoreClient.getAllProducts.mockResolvedValue(mockProducts);

    const res = await request(app).get('/api/products');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockProducts);
    expect(fakeStoreClient.getAllProducts).toHaveBeenCalledTimes(1);
  });

  test('GET /api/products/:id returns single product for valid id', async () => {
    const mockProduct = { id: 1, title: 'A', price: 9.99 };
    fakeStoreClient.getProductById.mockResolvedValue(mockProduct);

    const res = await request(app).get('/api/products/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockProduct);
    expect(fakeStoreClient.getProductById).toHaveBeenCalledWith('1');
  });

  test('GET /api/products/:id returns 400 for non-numeric id', async () => {
    const res = await request(app).get('/api/products/not-a-number');

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(fakeStoreClient.getProductById).not.toHaveBeenCalled();
  });

  test('GET /api/products/:id returns 404 when not found', async () => {
    const error = new Error('Not Found');
    error.status = 404;
    fakeStoreClient.getProductById.mockRejectedValue(error);

    const res = await request(app).get('/api/products/9999');

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /api/products/:id handles network failure with 503', async () => {
    const error = new Error('Network down');
    error.code = 'NETWORK_ERROR';
    fakeStoreClient.getProductById.mockRejectedValue(error);

    const res = await request(app).get('/api/products/1');

    expect(res.status).toBe(503);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /api/products handles upstream 500', async () => {
    const error = new Error('Upstream failure');
    error.status = 500;
    fakeStoreClient.getAllProducts.mockRejectedValue(error);

    const res = await request(app).get('/api/products');

    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty('error');
  });
});
