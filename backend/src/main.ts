import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // This lets your Vercel frontend talk to this backend
  app.enableCors({
    origin: true, 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // CHANGE THIS PART:
  // It checks if Render gave us a PORT, otherwise it uses 3000
  const port = process.env.PORT || 3000;
  
  // The '0.0.0.0' tells the app to listen on all network interfaces
  await app.listen(port, '0.0.0.0');
  
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();