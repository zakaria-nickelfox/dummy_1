import { Module, Logger } from '@nestjs/common';
import { AppController } from '@app/app.controller';
import { AppService } from '@app/app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from '@modules/health/health.module';
import { UsersModule } from '@modules/users/users.module';
import { AuthModule } from '@modules/auth/auth.module';
import { MailModule } from '@modules/mail/mail.module';
import { NotificationsModule } from '@modules/notifications/notifications.module';
import configuration from '@app/config/configuration';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { WinstonModule } from 'nest-winston';
import { winstonConfig } from '@common/logger/winston.config';
import { LoggerModule } from '@common/logger/logger.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: ['.env'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get<string>('DATABASE_URL') ?? './data/my_app_12.db';
        new Logger('TypeOrmModule').log(`Connecting to database: ${databaseUrl}`);
        return {
          type: 'better-sqlite3',
          database: databaseUrl,
          synchronize: false, // Never use synchronize in production
          autoLoadEntities: true,
          logging: configService.get<string>('NODE_ENV') === 'development' ? ['query', 'error'] : ['error'],
          migrations: [__dirname + '/migrations/*{.ts,.js}'],
          migrationsRun: false, // Migrations are run manually via CLI
        };
      },
    }),
    WinstonModule.forRoot(winstonConfig),
    EventEmitterModule.forRoot(),
    HealthModule,
    UsersModule,
    AuthModule,
    MailModule,
    NotificationsModule,
    LoggerModule, // Custom module to provide Winston logger
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
