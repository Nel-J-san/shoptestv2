export const testUsers = {
  validUser: {
    email: 'test@example.com',
    password: 'password',
    name: 'Test User'
  },
  invalidUser: {
    email: 'invalid@example.com',
    password: 'wrongpassword'
  }
};

export const testProducts = [
  {
    id: 1,
    name: 'Test Product 1',
    price: 99.99,
    category: 'electronics',
    stock: 10
  },
  {
    id: 2,
    name: 'Test Product 2',
    price: 149.99,
    category: 'clothing',
    stock: 5
  }
];

export const testOrder = {
  items: [
    { productId: 1, quantity: 2 },
    { productId: 2, quantity: 1 }
  ],
  total: 349.97,
  shippingAddress: {
    firstName: 'John',
    lastName: 'Doe',
    address: '123 Test St',
    city: 'Test City',
    zipCode: '12345'
  },
  paymentMethod: {
    cardNumber: '4111111111111111',
    expiryDate: '12/25',
    cvv: '123'
  }
};

export const getRandomEmail = () => {
  const timestamp = Date.now();
  return `test${timestamp}@example.com`;
};

export const getRandomProduct = () => {
  const id = Math.floor(Math.random() * 1000);
  return {
    id,
    name: `Test Product ${id}`,
    price: Math.round(Math.random() * 1000 * 100) / 100,
    category: ['electronics', 'clothing', 'home', 'books'][Math.floor(Math.random() * 4)],
    stock: Math.floor(Math.random() * 50) + 1
  };
};