import { Request, Response, NextFunction } from 'express';
import { jobService } from '../services/jobService';

export class JobController {
  getAllJobs = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const jobs = jobService.getAllJobs();
      res.json({ jobs, total: jobs.length });
    } catch (error) {
      next(error);
    }
  };

  getJobById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const job = jobService.getJobById(id);

      if (!job) {
        res.status(404).json({
          code: 'JOB_NOT_FOUND',
          message: `Job with id ${id} not found`
        });
        return;
      }

      res.json(job);
    } catch (error) {
      next(error);
    }
  };
}

export const jobController = new JobController();
