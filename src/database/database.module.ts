import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get<string>('PG_HOST'),
                port: configService.get<number>('PG_PORT'),
                username: configService.get<string>('PG_USER'),
                password: configService.get<string>('PG_PASSWORD'),
                database: configService.get<string>('PG_DATABASE'),
                entities: [__dirname + '/../**/*.entity{.ts,.js}'],
                synchronize: true
            }),

        })
    ]
})
export class DatabaseModule { }
