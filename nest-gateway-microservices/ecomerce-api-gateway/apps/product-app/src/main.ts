import { NestFactory } from '@nestjs/core';
import { ProductAppModule } from './product-app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductAppModule,
    {
      transport:Transport.TCP,
      options: {
        port: 3002,
      },
    },
  );
  app.useGlobalPipes(new ValidationPipe({whitelist:true, transform: true}));
  app.useLogger(app.get(Logger));
  await app.listen();
}
bootstrap();
