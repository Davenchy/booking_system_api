import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const docConfig = new DocumentBuilder()
    .setTitle('Booking System API')
    .setVersion('1.0')
    .setContact(
      'Davenchy',
      'https://github.com/Davenchy',
      'firon1222@gmail.com',
    )
    .addBearerAuth({ bearerFormat: 'jwt', type: 'http' })
    .build();

  const docFactory = () => SwaggerModule.createDocument(app, docConfig);
  app.use(
    '/api',
    apiReference({
      content: docFactory,
    }),
  );

  // SwaggerModule.setup('api', app, docFactory, {
  //   customSiteTitle: 'Booking System API',
  // });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
