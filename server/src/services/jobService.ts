import { storageService } from './storageService';
import { Job } from '../models/types';

export class JobService {
  getAllJobs(): Job[] {
    return storageService.getJobs();
  }

  getJobById(id: string): Job | undefined {
    return storageService.getJobById(id);
  }
}

export const jobService = new JobService();
