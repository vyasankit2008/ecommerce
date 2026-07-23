import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

import { User } from './users/user.entity';

import { ProductModule } from './products/product.module';
import { OrderModule } from './orders/order.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,

      envFilePath: '.env',
    }),

    ProductModule,

    OrderModule,

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],

      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({
        type: 'postgres',

        host: config.get('DATABASE_HOST'),

        port: config.get('DATABASE_PORT'),

        username: config.get('DATABASE_USER'),

        password: config.get('DATABASE_PASSWORD'),

        database: config.get('DATABASE_NAME'),

        entities: [User],

        synchronize: true,
      }),
    }),

    AuthModule,

    UsersModule,
  ],
})
export class AppModule {}
