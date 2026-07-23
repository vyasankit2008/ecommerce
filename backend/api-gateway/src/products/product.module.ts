import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { ProductController } from './product.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'PRODUCT_SERVICE',

        imports: [ConfigModule],

        inject: [ConfigService],

        useFactory: (config: ConfigService) => ({
          transport: Transport.TCP,

          options: {
            host: config.get<string>('PRODUCT_SERVICE_HOST'),

            port: config.get<number>('PRODUCT_SERVICE_PORT'),
          },
        }),
      },
    ]),
  ],

  controllers: [ProductController],
})
export class ProductModule {}
