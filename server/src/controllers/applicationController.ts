import { Request, Response, NextFunction } from 'express';
import { applicationService } from '../services/applicationService';
import { RecommendationStatus } from '../models/types';
import { securityAIService } from '../services/securityAIService';
import { SecurityValidationResult } from '../middleware/fileSecurityValidator';

export class ApplicationController {
  submitApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id: jobId } = req.params;
      const { email } = req.body;
      const cvFile = req.file;
      const clientIP = req.ip || req.socket.remoteAddress || 'unknown';

      if (!cvFile) {
        res.status(400).json({
          code: 'MISSING_CV',
          message: 'CV file is required'
        });
        return;
      }

      const cvContent = cvFile.buffer.toString('utf-8');

      const quickCheck = securityAIService.quickCVCheck(cvContent);
      if (!quickCheck.likely) {
        console.warn(`[SECURITY] Quick CV check failed for ${cvFile.originalname}: ${quickCheck.reason}`);
      }

      const securityValidation = (req as any).securityValidation as SecurityValidationResult | undefined;

      securityAIService.analyzeContentSecurity(cvContent, clientIP, cvFile.originalname)
        .then(result => {
          if (result.suspiciousContent) {
            console.warn(`[SECURITY] AI flagged suspicious content in ${cvFile.originalname}: ${result.reason}`);
          }
        })
        .catch(err => {
          console.error('[SECURITY] AI security check error:', err);
        });

      const application = await applicationService.submitApplication(
        jobId,
        email,
        cvContent,
        cvFile.originalname
      );

      res.status(201).json({
        id: application.id,
        jobId: application.jobId,
        email: application.email,
        status: application.recommendation?.status || RecommendationStatus.PENDING,
        recommendation: application.recommendation,
        createdAt: application.createdAt
      });
    } catch (error) {
      next(error);
    }
  };

  getApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const application = await applicationService.getApplication(id);

      if (!application) {
        res.status(404).json({
          code: 'APPLICATION_NOT_FOUND',
          message: `Application with id ${id} not found`
        });
        return;
    }

      res.json({
        id: application.id,
        jobId: application.jobId,
        email: application.email,
        status: application.recommendation?.status || RecommendationStatus.PENDING,
        recommendation: application.recommendation,
        createdAt: application.createdAt
      });
    } catch (error) {
      next(error);
    }
  };
}

export const applicationController = new ApplicationController();
