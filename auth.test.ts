import request from 'supertest';
import { createApp } from '../src/app';

const app = createApp();

const validUser = {
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
  password: 'Password123',
};

describe('Auth API', () => {
  describe('POST /api/v1/auth/register', () => {
    it('registers a new user and returns an access token', async () => {
      const res = await request(app).post('/api/v1/auth/register').send(validUser);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(validUser.email);
      expect(res.body.data.accessToken).toBeDefined();
      expect(res.headers['set-cookie']).toBeDefined();
    });

    it('rejects duplicate emails', async () => {
      await request(app).post('/api/v1/auth/register').send(validUser);
      const res = await request(app).post('/api/v1/auth/register').send(validUser);

      expect(res.status).toBe(409);
      expect(res.body.errorCode).toBe('EMAIL_TAKEN');
    });

    it('rejects a weak password', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ ...validUser, email: 'weak@example.com', password: 'short' });

      expect(res.status).toBe(400);
      expect(res.body.errorCode).toBe('VALIDATION_ERROR');
    });
  });

  describe('POST /api/v1/auth/login', () => {
    beforeEach(async () => {
      await request(app).post('/api/v1/auth/register').send(validUser);
    });

    it('logs in with correct credentials', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: validUser.email, password: validUser.password });

      expect(res.status).toBe(200);
      expect(res.body.data.accessToken).toBeDefined();
    });

    it('rejects incorrect password', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: validUser.email, password: 'WrongPassword1' });

      expect(res.status).toBe(401);
      expect(res.body.errorCode).toBe('INVALID_CREDENTIALS');
    });
  });

  describe('GET /api/v1/auth/me', () => {
    it('rejects requests without a token', async () => {
      const res = await request(app).get('/api/v1/auth/me');
      expect(res.status).toBe(401);
      expect(res.body.errorCode).toBe('NO_TOKEN');
    });

    it('returns the authenticated user id with a valid token', async () => {
      const registerRes = await request(app).post('/api/v1/auth/register').send(validUser);
      const token = registerRes.body.data.accessToken;

      const res = await request(app).get('/api/v1/auth/me').set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.userId).toBeDefined();
    });
  });

  describe('POST /api/v1/auth/refresh', () => {
    it('rotates tokens given a valid refresh cookie', async () => {
      const registerRes = await request(app).post('/api/v1/auth/register').send(validUser);
      const cookie = registerRes.headers['set-cookie'];

      const res = await request(app).post('/api/v1/auth/refresh').set('Cookie', cookie);

      expect(res.status).toBe(200);
      expect(res.body.data.accessToken).toBeDefined();
    });

    it('rejects requests with no refresh cookie', async () => {
      const res = await request(app).post('/api/v1/auth/refresh');
      expect(res.status).toBe(401);
    });
  });
});
