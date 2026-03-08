import 'dotenv/config';
import app from './app';
import { config } from './config/env';

const server = app.listen(config.port, () => {
  console.log(`🚀 MINIMAL API running on http://localhost:${config.port}`);
  console.log(`📱 Client: ${config.clientUrl}`);
  console.log(`🔧 Admin: ${config.adminUrl}`);
  console.log(`🌍 Environment: ${config.nodeEnv}`);
});

process.on('SIGTERM', () => {
  server.close(() => {
    console.log('Server shut down gracefully');
    process.exit(0);
  });
});
