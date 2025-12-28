import express, { Express } from 'express';
import cors from 'cors';
import { errors } from 'celebrate';
import jobRoutes from '../../routes/jobRoutes';
import applicationRoutes from '../../routes/applicationRoutes';
import { errorHandler } from '../../middleware/errorHandler';

export const createTestApp = (): Express => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // Routes
  app.use('/api/jobs', jobRoutes);
  app.use('/api', applicationRoutes);

  // Health check
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: 'test'
    });
  });

  // Error handlers
  app.use(errors());
  app.use(errorHandler);

  return app;
};
