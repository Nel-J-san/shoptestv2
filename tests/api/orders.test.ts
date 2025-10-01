import { describe, it, expect } from 'vitest';

describe('Orders API', () => {
  const validOrder = {
    items: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 }
    ],
    total: 349.98,
    shippingAddress: {
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Main St',
      city: 'Anytown',
      zipCode: '12345'
    },
    paymentMethod: {
      cardNumber: '4111111111111111',
      expiryDate: '12/25',
      cvv: '123'
    }
  };

  it('should create a new order', async () => {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validOrder)
    });
    
    const result = await response.json();
    
    expect(response.status).toBe(201);
    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('status');
    expect(result.status).toBe('confirmed');
    expect(result.total).toBe(validOrder.total);
  });

  it('should validate required fields', async () => {
    const invalidOrder = { ...validOrder };
    delete invalidOrder.items;
    
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidOrder)
    });
    
    expect(response.status).toBe(400);
  });

  it('should validate order total calculation', async () => {
    const invalidOrder = { ...validOrder, total: 999.99 };
    
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidOrder)
    });
    
    expect(response.status).toBe(400);
  });

  it('should validate shipping address', async () => {
    const invalidOrder = { ...validOrder };
    delete invalidOrder.shippingAddress.firstName;
    
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidOrder)
    });
    
    expect(response.status).toBe(400);
  });

  it('should retrieve order by ID', async () => {
    // First create an order
    const createResponse = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validOrder)
    });
    
    const createdOrder = await createResponse.json();
    
    // Then retrieve it
    const getResponse = await fetch(`/api/orders/${createdOrder.id}`);
    const retrievedOrder = await getResponse.json();
    
    expect(getResponse.status).toBe(200);
    expect(retrievedOrder.id).toBe(createdOrder.id);
    expect(retrievedOrder.total).toBe(validOrder.total);
  });

  it('should return 404 for non-existent order', async () => {
    const response = await fetch('/api/orders/999999');
    expect(response.status).toBe(404);
  });
});