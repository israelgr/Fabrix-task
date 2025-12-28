import request from 'supertest';
import { createTestApp } from '../helpers/testApp';

// Mock storage service to prevent file system operations
jest.mock('../../services/storageService', () => ({
  storageService: {
    initialize: jest.fn().mockResolvedValue(undefined),
    getJobs: jest.fn().mockReturnValue([]),
    getJobById: jest.fn().mockReturnValue(undefined)
  }
}));

describe('Health Check Endpoint', () => {
  const app = createTestApp();

  it('should return health status with 200', async () => {
    const response = await request(app)
      .get('/health')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toEqual({
      status: 'ok',
      timestamp: expect.any(String),
      environment: 'test'
    });
  });

  it('should have valid ISO timestamp', async () => {
    const response = await request(app).get('/health');

    const date = new Date(response.body.timestamp);
    expect(date.toISOString()).toBe(response.body.timestamp);
  });

  it('should return correct environment', async () => {
    const response = await request(app).get('/health');

    expect(response.body.environment).toBe('test');
  });
});
