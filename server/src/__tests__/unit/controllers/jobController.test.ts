import { Request, Response, NextFunction } from 'express';
import { JobController } from '../../../controllers/jobController';
import { sampleJobs, createMockJob } from '../../helpers/mockFactories';

// Mock the service
jest.mock('../../../services/jobService', () => ({
  jobService: {
    getAllJobs: jest.fn(),
    getJobById: jest.fn()
  }
}));

import { jobService } from '../../../services/jobService';

describe('JobController', () => {
  let controller: JobController;
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    controller = new JobController();
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe('getAllJobs', () => {
    it('should return all jobs with total count', async () => {
      (jobService.getAllJobs as jest.Mock).mockReturnValue(sampleJobs);
      mockReq = {};

      await controller.getAllJobs(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.json).toHaveBeenCalledWith({
        jobs: sampleJobs,
        total: sampleJobs.length
      });
    });

    it('should return empty array when no jobs exist', async () => {
      (jobService.getAllJobs as jest.Mock).mockReturnValue([]);
      mockReq = {};

      await controller.getAllJobs(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.json).toHaveBeenCalledWith({
        jobs: [],
        total: 0
      });
    });

    it('should call next with error on service failure', async () => {
      const error = new Error('Service error');
      (jobService.getAllJobs as jest.Mock).mockImplementation(() => {
        throw error;
      });
      mockReq = {};

      await controller.getAllJobs(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe('getJobById', () => {
    it('should return job when found', async () => {
      const job = createMockJob({ id: 'job-001' });
      (jobService.getJobById as jest.Mock).mockReturnValue(job);
      mockReq = { params: { id: 'job-001' } };

      await controller.getJobById(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.json).toHaveBeenCalledWith(job);
    });

    it('should return 404 when job not found', async () => {
      (jobService.getJobById as jest.Mock).mockReturnValue(undefined);
      mockReq = { params: { id: 'job-999' } };

      await controller.getJobById(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        code: 'JOB_NOT_FOUND',
        message: 'Job with id job-999 not found'
      });
    });

    it('should call next with error on service failure', async () => {
      const error = new Error('Service error');
      (jobService.getJobById as jest.Mock).mockImplementation(() => {
        throw error;
      });
      mockReq = { params: { id: 'job-001' } };

      await controller.getJobById(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });
});
