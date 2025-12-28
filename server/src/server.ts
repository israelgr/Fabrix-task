import { createApp } from './app';
import { config } from './config';

const start = async () => {
  try {
    const app = await createApp();

    app.listen(config.port, () => {
      console.log(`Server running on http://localhost:${config.port}`);
      console.log(`Health check: http://localhost:${config.port}/health`);
      console.log(`API endpoints:`);
      console.log(`  GET  /api/jobs`);
      console.log(`  GET  /api/jobs/:id`);
      console.log(`  POST /api/jobs/:id/apply`);
      console.log(`  GET  /api/applications/:id`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();
