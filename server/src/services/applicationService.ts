import { v4 as uuidv4 } from 'uuid';
import { storageService } from './storageService';
import { jobService } from './jobService';
import { aiService } from './aiService';
import { Application, RecommendationStatus } from '../models/types';
import { AppError } from '../middleware/errorHandler';

export class ApplicationService {
  async submitApplication(
    jobId: string,
    email: string,
    cvContent: string,
    cvFileName: string
  ): Promise<Application> {
    const job = jobService.getJobById(jobId);
    if (!job) {
      throw new AppError(404, 'JOB_NOT_FOUND', `Job with id ${jobId} not found`);
    }

    const now = new Date().toISOString();
    const application: Application = {
      id: uuidv4(),
      jobId,
      email,
      cvContent,
      cvFileName,
      recommendation: {
        status: RecommendationStatus.PENDING,
        explanation: 'Your application is being reviewed by our AI system.',
        analyzedAt: now
      },
      createdAt: now,
      updatedAt: now
    };

    await storageService.createApplication(application);

    this.processAIRecommendation(application.id).catch(err => {
      console.error('AI processing failed:', err);
    });

    return application;
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return storageService.getApplicationById(id);
  }

  private async processAIRecommendation(applicationId: string): Promise<void> {
    const application = storageService.getApplicationById(applicationId);
    if (!application) return;

    const job = jobService.getJobById(application.jobId);
    if (!job) return;

    try {
      const recommendation = await aiService.analyzeCV(application.cvContent, job);

      await storageService.updateApplication(applicationId, {
        recommendation
      });

      console.log(`AI recommendation for application ${applicationId}: ${recommendation.status}`);
    } catch (error) {
      console.error(`AI analysis error for application ${applicationId}:`, error);

      await storageService.updateApplication(applicationId, {
        recommendation: {
          status: RecommendationStatus.ERROR,
          explanation: 'AI analysis encountered an error. Please try again later.',
          analyzedAt: new Date().toISOString()
        }
      });
    }
  }
}

export const applicationService = new ApplicationService();
