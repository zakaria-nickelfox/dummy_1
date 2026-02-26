import { utilities as nestWinstonModuleUtilities, WinstonModuleOptions } from 'nest-winston';
import * as winston from 'winston';
import 'winston-daily-rotate-file';
import { ConfigService } from '@nestjs/config';

const configService = new ConfigService(); // Instantiate ConfigService to read env vars
const logDir = configService.get<string>('LOG_DIR') ?? './logs';
const logLevel = configService.get<string>('LOG_LEVEL') ?? 'info';
const nodeEnv = configService.get<string>('NODE_ENV') ?? 'development';

export const winstonConfig: WinstonModuleOptions = {
  level: logLevel,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json(), // JSON format for production logs
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.ms(),
        nestWinstonModuleUtilities.format.nestLike('my_app_12', {
          colors: nodeEnv === 'development', // Colorized console in development
          prettyPrint: nodeEnv === 'development',
        }),
      ),
      level: logLevel,
    }),
    new winston.transports.DailyRotateFile({
      filename: `${logDir}/error-%DATE%.log`,
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
      level: 'error', // Separate error.log file
    }),
    new winston.transports.DailyRotateFile({
      filename: `${logDir}/combined-%DATE%.log`,
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
      level: logLevel, // Combined log file
    }),
  ],
};
