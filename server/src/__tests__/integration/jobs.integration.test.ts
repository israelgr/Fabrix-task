import request from 'supertest';
import { createTestApp } from '../helpers/testApp';
import { sampleJobs } from '../helpers/mockFactories';

// Mock storage service
jest.mock('../../services/storageService', () => ({
  storageService: {
    initialize: jest.fn().mockResolvedValue(undefined),
    getJobs: jest.fn().mockReturnValue([
      {
        id: 'job-001',
        title: 'Senior Backend Developer',
        description: 'Build scalable services',
        requirements: ['Node.js', 'TypeScript'],
        location: 'Remote',
        department: 'Engineering',
        createdAt: new Date().toISOString()
      },
      {
        id: 'job-002',
        title: 'Full-Stack Engineer',
        description: 'Work on web apps',
        requirements: ['React', 'Node.js'],
        location: 'Remote',
        department: 'Engineering',
        createdAt: new Date().toISOString()
      }
    ]),
    getJobById: jest.fn((id: string) => {
      if (id === 'job-001') {
        return {
          id: 'job-001',
          title: 'Senior Backend Developer',
          description: 'Build scalable services',
          requirements: ['Node.js', 'TypeScript'],
          location: 'Remote',
          department: 'Engineering',
          createdAt: new Date().toISOString()
        };
      }
      return undefined;
    })
  }
}));

describe('Jobs API Integration', () => {
  const app = createTestApp();

  describe('GET /api/jobs', () => {
    it('should return all jobs with 200', async () => {
      const response = await request(app)
        .get('/api/jobs')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('jobs');
      expect(response.body).toHaveProperty('total');
      expect(response.body.jobs).toBeInstanceOf(Array);
      expect(response.body.total).toBe(response.body.jobs.length);
    });

    it('should return jobs array with expected structure', async () => {
      const response = await request(app)
        .get('/api/jobs')
        .expect(200);

      expect(response.body.jobs.length).toBeGreaterThan(0);
      expect(response.body.jobs[0]).toHaveProperty('id');
      expect(response.body.jobs[0]).toHaveProperty('title');
      expect(response.body.jobs[0]).toHaveProperty('description');
      expect(response.body.jobs[0]).toHaveProperty('requirements');
    });
  });

  describe('GET /api/jobs/:id', () => {
    it('should return a job by valid ID', async () => {
      const response = await request(app)
        .get('/api/jobs/job-001')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('id', 'job-001');
      expect(response.body).toHaveProperty('title');
      expect(response.body).toHaveProperty('description');
      expect(response.body).toHaveProperty('requirements');
    });

    it('should return 404 for non-existent job', async () => {
      const response = await request(app)
        .get('/api/jobs/job-999')
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body).toHaveProperty('code', 'JOB_NOT_FOUND');
      expect(response.body).toHaveProperty('message');
    });

    it('should return 400 for invalid job ID format', async () => {
      const response = await request(app)
        .get('/api/jobs/invalid-format')
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    it('should return 400 for job ID without number', async () => {
      const response = await request(app)
        .get('/api/jobs/job-abc')
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });
  });
});
