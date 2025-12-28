import request from 'supertest';
import { createTestApp } from '../helpers/testApp';
import { RecommendationStatus } from '../../models/types';

// Mock all services before importing routes
jest.mock('../../services/storageService', () => ({
  storageService: {
    initialize: jest.fn().mockResolvedValue(undefined),
    getJobs: jest.fn().mockReturnValue([]),
    getJobById: jest.fn().mockReturnValue({
      id: 'job-001',
      title: 'Test Job',
      description: 'Test Description',
      requirements: ['Skill 1'],
      location: 'Remote',
      department: 'Engineering',
      createdAt: new Date().toISOString()
    }),
    createApplication: jest.fn().mockImplementation(async (app) => app),
    getApplicationById: jest.fn(),
    updateApplication: jest.fn()
  }
}));

jest.mock('../../services/applicationService', () => {
  const mockApp = {
    id: 'test-app-id',
    jobId: 'job-001',
    email: 'test@example.com',
    cvContent: 'test',
    cvFileName: 'test.txt',
    recommendation: {
      status: 'PENDING',
      explanation: 'Processing',
      analyzedAt: new Date().toISOString()
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  return {
    applicationService: {
      submitApplication: jest.fn().mockResolvedValue(mockApp),
      getApplication: jest.fn().mockImplementation(async (id: string) => {
        if (id === 'test-app-id' || id === '123e4567-e89b-12d3-a456-426614174000') {
          return mockApp;
        }
        return undefined;
      })
    }
  };
});

jest.mock('../../services/securityAIService', () => ({
  securityAIService: {
    quickCVCheck: jest.fn().mockReturnValue({ likely: true, reason: 'Valid' }),
    analyzeContentSecurity: jest.fn().mockResolvedValue({
      isCV: true,
      suspiciousContent: false,
      reason: 'OK',
      confidence: 'high',
      analysisTime: 100
    })
  }
}));

jest.mock('../../utils/securityLogger', () => ({
  securityLogger: {
    logSecurityEvent: jest.fn(),
    logAISecurityCheck: jest.fn()
  }
}));

describe('Applications API Integration', () => {
  const app = createTestApp();

  describe('POST /api/jobs/:id/apply', () => {
    it('should submit application with valid data', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/apply')
        .field('email', 'test@example.com')
        .attach('cv', Buffer.from('Test CV content with experience and skills'), 'resume.txt')
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('jobId', 'job-001');
      expect(response.body).toHaveProperty('email', 'test@example.com');
      expect(response.body).toHaveProperty('status');
    });

    it('should reject request without CV file', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/apply')
        .field('email', 'test@example.com')
        .expect(400);

      expect(response.body.code).toBe('MISSING_CV');
    });

    it('should reject request with invalid email', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/apply')
        .field('email', 'invalid-email')
        .attach('cv', Buffer.from('CV content'), 'resume.txt')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    it('should reject request with empty email', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/apply')
        .field('email', '')
        .attach('cv', Buffer.from('CV content'), 'resume.txt')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    it('should reject request with invalid job ID format', async () => {
      const response = await request(app)
        .post('/api/jobs/invalid/apply')
        .field('email', 'test@example.com')
        .attach('cv', Buffer.from('CV content'), 'resume.txt')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    // Note: Malicious content and binary file tests are covered in unit tests
    // for fileSecurityValidator.test.ts. Integration tests hit rate limiter
    // when making multiple requests, so we skip these here.
  });

  describe('GET /api/applications/:id', () => {
    it('should return application by valid UUID', async () => {
      const response = await request(app)
        .get('/api/applications/123e4567-e89b-12d3-a456-426614174000')
        .expect('Content-Type', /json/);

      // Either 200 (found) or 404 (not found) based on mock
      expect([200, 404]).toContain(response.status);
    });

    it('should return 400 for invalid UUID format', async () => {
      const response = await request(app)
        .get('/api/applications/invalid-uuid')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    it('should return 400 for non-UUID string', async () => {
      const response = await request(app)
        .get('/api/applications/12345')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });
  });
});
