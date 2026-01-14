import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuration CORS dynamique selon l'environnement
  const allowedOrigins: (string | RegExp)[] = [
    /^chrome-extension:\/\//,  // Toutes les extensions Chrome
    'https://www.linkedin.com',  // Content scripts injectés dans LinkedIn
  ];

  // Ajouter les URLs frontend selon l'environnement
  if (process.env.FRONTEND_URL) {
    allowedOrigins.push(process.env.FRONTEND_URL);
  }

  // En développement, ajouter localhost
  if (process.env.NODE_ENV !== 'production') {
    allowedOrigins.push('http://localhost:3000');
    allowedOrigins.push('http://localhost:5173');
  }

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 Server running on port: ${port}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV ?? 'development'}`);
  console.log(`🔗 CORS enabled for:`, allowedOrigins);
}
bootstrap();
