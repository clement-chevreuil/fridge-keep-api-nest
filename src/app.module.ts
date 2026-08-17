import { Module } from '@nestjs/common';
import { FoodModule } from './food/food.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const dbType = configService.get<string>('DB_TYPE', 'postgres');
        const baseConfig = {
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          synchronize: true,
        };

        if (dbType === 'sqlite') {
          return {
            ...baseConfig,
            type: 'sqlite',
            database: configService.get<string>(
              'DB_DATABASE_PATH',
              './data.db',
            ),
          };
        }

        return {
          ...baseConfig,
          type: 'postgres',
          host: configService.get<string>('DB_HOST'),
          port: configService.get<number>('DB_PORT'),
          username: configService.get<string>('DB_USERNAME'),
          password: configService.get<string>('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME'),
        };
      },
      inject: [ConfigService],
    }),
    FoodModule,
  ],
})
export class AppModule {}
