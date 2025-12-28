import { Job, Application, RecommendationStatus, AIRecommendation } from '../../models/types';
import { v4 as uuidv4 } from 'uuid';

export const createMockJob = (overrides: Partial<Job> = {}): Job => ({
  id: 'job-001',
  title: 'Test Developer',
  description: 'Test job description',
  requirements: ['TypeScript', 'Node.js', 'Testing'],
  location: 'Remote',
  department: 'Engineering',
  createdAt: new Date().toISOString(),
  ...overrides
});

export const createMockApplication = (overrides: Partial<Application> = {}): Application => ({
  id: uuidv4(),
  jobId: 'job-001',
  email: 'test@example.com',
  cvContent: 'Test CV content with experience and skills',
  cvFileName: 'test-cv.txt',
  recommendation: {
    status: RecommendationStatus.PENDING,
    explanation: 'Processing...',
    analyzedAt: new Date().toISOString()
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides
});

export const createMockRecommendation = (
  overrides: Partial<AIRecommendation> = {}
): AIRecommendation => ({
  status: RecommendationStatus.RECOMMENDED,
  explanation: 'Strong candidate with relevant experience',
  analyzedAt: new Date().toISOString(),
  ...overrides
});

export const sampleJobs: Job[] = [
  createMockJob({ id: 'job-001', title: 'Senior Backend Developer' }),
  createMockJob({ id: 'job-002', title: 'Full-Stack Engineer' }),
  createMockJob({ id: 'job-003', title: 'DevOps Engineer' })
];
