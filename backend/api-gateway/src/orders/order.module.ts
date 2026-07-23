import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { ConfigModule, ConfigService } from '@nestjs/config';

import { OrderController } from './order.controller';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'ORDER_SERVICE',

        imports: [ConfigModule],

        inject: [ConfigService],

        useFactory: (config: ConfigService) => ({
          transport: Transport.TCP,

          options: {
            host: config.get<string>('ORDER_SERVICE_HOST'),

            port: config.get<number>('ORDER_SERVICE_PORT'),
          },
        }),
      },
    ]),
  ],

  controllers: [OrderController],
})
export class OrderModule {}
