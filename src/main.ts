import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v2');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remueve los datos que vengan en la petición que no hagan parte del DTO
      forbidNonWhitelisted: true, // Prohibe que se envíen datos adicionales no definidos en el DTO
      transform: true, // Transforma los datos al tipo definido en el DTO
      transformOptions: {
        enableImplicitConversion: true, // Permite la conversión implícita de tipos
      },
    }),
  );

  await app.listen(process.env.PORT || 3002);
  console.log('App running on port', process.env.PORT);
}
bootstrap();
