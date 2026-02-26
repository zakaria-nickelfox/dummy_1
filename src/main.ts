import { NestFactory } from '@nestjs/core';
import { AppModule } from '@app/app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { HttpExceptionFilter } from '@common/filters/http-exception.filter';
import { ResponseTransformInterceptor } from '@common/interceptors/response-transform.interceptor';
import { LoggingInterceptor } from '@common/interceptors/logging.interceptor';
import { WINSTON_MODULE_NEST_PROVIDER, WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger as WinstonLogger } from 'winston';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set global prefix for API endpoints
  app.setGlobalPrefix('api/v1');

  // Enable CORS for frontend applications
  app.enableCors({
    origin: true, // Allow all origins for simplicity, configure specific origins in production
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization',
  });

  // Use cookie-parser middleware
  app.use(cookieParser());

  // Use helmet for security headers
  app.use(helmet());

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that are not defined in the DTO
      transform: true, // Automatically transform payloads to DTO instances
      forbidNonWhitelisted: true, // Throw an error if non-whitelisted properties are present
      transformOptions: {
        enableImplicitConversion: true, // Allow implicit type conversion for path/query params
      },
    }),
  );

  // Get the Winston logger instance from the DI container
  const winstonLogger = app.get<WinstonLogger>(WINSTON_MODULE_PROVIDER);
  const nestWinstonLogger = app.get(WINSTON_MODULE_NEST_PROVIDER);

  // Set the application logger to Winston
  app.useLogger(nestWinstonLogger);

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter(new Logger('HttpExceptionFilter')));

  // Global interceptors
  app.useGlobalInterceptors(
    new ResponseTransformInterceptor(),
    new LoggingInterceptor(winstonLogger), // Pass the Winston logger instance
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);
  new Logger('Bootstrap').log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
