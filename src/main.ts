import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS yapılandırması
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*', // Production'da mutlaka belirli domain'ler belirtin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Global Validation Pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // DTO'da olmayan alanları filtrele
      forbidNonWhitelisted: true, // DTO'da olmayan alan gelirse hata fırlat
      transform: true, // Tipleri otomatik dönüştür
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global prefix (tüm route'lar için)
  app.setGlobalPrefix('api/v1');

  // Swagger API Dokümantasyonu
  const config = new DocumentBuilder()
    .setTitle('Admin Panel API')
    .setDescription('Admin panel template API documentation')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Application is running on: http://localhost:${port}/api/v1`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
}
bootstrap();