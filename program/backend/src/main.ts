import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api'); // semua endpoint diawali /api

  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000', // hanya frontend kita yang boleh akses
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // buang field yang tidak ada di DTO
      forbidNonWhitelisted: true, // tolak jika ada field asing
      transform: true,            // ubah tipe data otomatis sesuai DTO
    }),
  );

  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();