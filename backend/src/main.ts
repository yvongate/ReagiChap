import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Active CORS pour permettre à l'extension Chrome de communiquer
  app.enableCors({
    origin: [
      /^chrome-extension:\/\//,  // Toutes les extensions Chrome
      'http://localhost:3000',    // Frontend local si besoin
      'http://localhost:5173',    // Vite dev server
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(`🚀 Server running on: http://localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();
