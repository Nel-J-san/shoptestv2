import { beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { rest } from 'msw';

// Mock API server for testing
const server = setupServer(
  rest.get('/api/products', (req, res, ctx) => {
    return res(ctx.json([
      { id: 1, name: 'Test Product', price: 99.99, category: 'electronics' },
      { id: 2, name: 'Another Product', price: 149.99, category: 'clothing' },
    ]));
  }),

  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(ctx.json({ token: 'mock-token', user: { id: 1, email: 'test@example.com' } }));
  }),

  rest.post('/api/orders', (req, res, ctx) => {
    return res(ctx.json({ id: 1, status: 'confirmed', total: 99.99 }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());