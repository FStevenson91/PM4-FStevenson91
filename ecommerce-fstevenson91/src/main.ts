import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { RemovePasswordInterceptor } from './common/interceptors/remove-password.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const swaggerDocument = new DocumentBuilder()
  .setTitle('PI BACKEND')
  .setVersion('1.0.0')
  .setDescription('Esta es la API del proyecto ecommerce del M4')
  .addBearerAuth(
    {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'Authorization',
      in: 'header',
    },
      'access-token')
  .build();

  const document = SwaggerModule.createDocument(app, swaggerDocument);
  SwaggerModule.setup("api", app, document) 


  app.useGlobalPipes(new ValidationPipe());

  app.useGlobalInterceptors(new RemovePasswordInterceptor());

  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();
