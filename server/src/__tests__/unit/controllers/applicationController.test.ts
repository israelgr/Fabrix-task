import { Request, Response, NextFunction } from 'express';
import { ApplicationController } from '../../../controllers/applicationController';
import { createMockApplication } from '../../helpers/mockFactories';
import { RecommendationStatus } from '../../../models/types';

// Mock services
jest.mock('../../../services/applicationService', () => ({
  applicationService: {
    submitApplication: jest.fn(),
    getApplication: jest.fn()
  }
}));

jest.mock('../../../services/securityAIService', () => ({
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

import { applicationService } from '../../../services/applicationService';

describe('ApplicationController', () => {
  let controller: ApplicationController;
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    controller = new ApplicationController();
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe('submitApplication', () => {
    it('should submit application successfully', async () => {
      const mockApp = createMockApplication({
        id: 'test-app-id',
        jobId: 'job-001',
        email: 'test@example.com'
      });
      (applicationService.submitApplication as jest.Mock).mockResolvedValue(mockApp);

      mockReq = {
        params: { id: 'job-001' },
        body: { email: 'test@example.com' },
        file: {
          buffer: Buffer.from('CV content'),
          originalname: 'resume.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      await controller.submitApplication(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({
          id: mockApp.id,
          jobId: mockApp.jobId,
          email: mockApp.email,
          status: RecommendationStatus.PENDING
        })
      );
    });

    it('should return 400 when CV file is missing', async () => {
      mockReq = {
        params: { id: 'job-001' },
        body: { email: 'test@example.com' },
        file: undefined,
        ip: '127.0.0.1'
      };

      await controller.submitApplication(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        code: 'MISSING_CV',
        message: 'CV file is required'
      });
    });

    it('should call next with error on service failure', async () => {
      const error = new Error('Service error');
      (applicationService.submitApplication as jest.Mock).mockRejectedValue(error);

      mockReq = {
        params: { id: 'job-001' },
        body: { email: 'test@example.com' },
        file: {
          buffer: Buffer.from('CV content'),
          originalname: 'resume.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      await controller.submitApplication(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe('getApplication', () => {
    it('should return application when found', async () => {
      const mockApp = createMockApplication({
        id: 'test-app-id',
        jobId: 'job-001'
      });
      (applicationService.getApplication as jest.Mock).mockResolvedValue(mockApp);

      mockReq = { params: { id: 'test-app-id' } };

      await controller.getApplication(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({
          id: mockApp.id,
          jobId: mockApp.jobId
        })
      );
    });

    it('should return 404 when application not found', async () => {
      (applicationService.getApplication as jest.Mock).mockResolvedValue(undefined);

      mockReq = { params: { id: 'non-existent-id' } };

      await controller.getApplication(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        code: 'APPLICATION_NOT_FOUND',
        message: 'Application with id non-existent-id not found'
      });
    });

    it('should call next with error on service failure', async () => {
      const error = new Error('Service error');
      (applicationService.getApplication as jest.Mock).mockRejectedValue(error);

      mockReq = { params: { id: 'test-app-id' } };

      await controller.getApplication(
        mockReq as Request,
        mockRes as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });
});
