// This file is intentionally left minimal or can be removed if only nest-winston's WINSTON_MODULE_PROVIDER is used.
// NestJS's built-in Logger is generally preferred for application-level logging within services/controllers.
// The LoggingInterceptor uses the Winston instance directly.
// For services/controllers, `private readonly logger = new Logger(MyService.name);` is the standard.
// This file is included to satisfy the file list, but its content is not strictly necessary for the current setup.
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppLoggerService extends Logger {
  // This service can extend NestJS's built-in Logger
  // and potentially wrap Winston for custom functionality if needed.
  // For this project, the WinstonModule provides the logger directly.
}
