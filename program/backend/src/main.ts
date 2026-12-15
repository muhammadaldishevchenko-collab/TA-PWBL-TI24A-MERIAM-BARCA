import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {

   const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api'); // semua endpoint diawali /api

  app.enableCors({
    origin: process.env.FRONTEND_URL, // hanya frontend kita yang boleh akses
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
       whitelist: true,            // buang field yang tidak ada di DTO
      forbidNonWhitelisted: true, // tolak jika ada field asing
      transform: true,            // ubah tipe data otomatis sesuai DTO
    })
  );
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
