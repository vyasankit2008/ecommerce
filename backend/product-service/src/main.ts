import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        host: 'localhost',
        port: Number(process.env.PORT),
      },
    },
  );

  await app.listen();

  console.log(
    `Product Service Running At : http://localhost:${process.env.PORT}`,
  );
}

bootstrap();
