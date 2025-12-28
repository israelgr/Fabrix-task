import express from 'express';
import cors from 'cors';
import { errors } from 'celebrate';
import { config } from './config';
import { storageService } from './services/storageService';
import jobRoutes from './routes/jobRoutes';
import applicationRoutes from './routes/applicationRoutes';
import { errorHandler } from './middleware/errorHandler';

export const createApp = async () => {
  const app = express();

  app.use(cors({
    origin: config.allowedOrigins,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }));

  app.use(express.json());

  await storageService.initialize();

  app.use('/api/jobs', jobRoutes);
  app.use('/api', applicationRoutes);

  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: config.nodeEnv
    });
  });

  // Celebrate validation error handler (must be before generic error handler)
  app.use(errors());

  // Error handling (must be last)
  app.use(errorHandler);

  return app;
};
