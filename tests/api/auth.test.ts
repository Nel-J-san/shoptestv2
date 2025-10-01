import { describe, it, expect } from 'vitest';

describe('Authentication API', () => {
  it('should authenticate valid user credentials', async () => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password'
      })
    });
    
    const result = await response.json();
    
    expect(response.status).toBe(200);
    expect(result).toHaveProperty('token');
    expect(result).toHaveProperty('user');
    expect(result.user).toHaveProperty('email');
  });

  it('should reject invalid credentials', async () => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'invalid@example.com',
        password: 'wrongpassword'
      })
    });
    
    expect(response.status).toBe(401);
  });

  it('should validate email format', async () => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'invalid-email',
        password: 'password'
      })
    });
    
    expect(response.status).toBe(400);
  });

  it('should require password field', async () => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com'
      })
    });
    
    expect(response.status).toBe(400);
  });

  it('should return user profile with valid token', async () => {
    // First login
    const loginResponse = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password'
      })
    });
    
    const loginResult = await loginResponse.json();
    const token = loginResult.token;
    
    // Then get profile
    const profileResponse = await fetch('/api/auth/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const profile = await profileResponse.json();
    
    expect(profileResponse.status).toBe(200);
    expect(profile).toHaveProperty('email');
    expect(profile.email).toBe('test@example.com');
  });
});