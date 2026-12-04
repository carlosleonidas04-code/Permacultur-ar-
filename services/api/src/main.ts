import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true
    })
  );
  app.enableCors();
  app.setGlobalPrefix('v1');

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`Permacultur-ar API escuchando en http://localhost:${port}/v1`);
}

bootstrap();
