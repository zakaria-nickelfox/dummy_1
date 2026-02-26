import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Inject } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger as WinstonLogger } from 'winston';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(@Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger) {} // Rule 23

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest<Request>();
    const res = context.switchToHttp().getResponse<Response>();
    const { method, url, ip } = req;
    const now = Date.now();

    this.logger.info(`Incoming Request: ${method} ${url} from ${ip}`, {
      method,
      url,
      ip,
      timestamp: new Date().toISOString(),
    }); // Rule 29

    return next.handle().pipe(
      tap(() => {
        const responseTime = Date.now() - now;
        this.logger.info(`Outgoing Response: ${method} ${url} - Status: ${res.statusCode} - Duration: ${responseTime}ms`, {
          method,
          url,
          statusCode: res.statusCode,
          responseTime,
          timestamp: new Date().toISOString(),
        }); // Rule 29
      }),
    );
  }
}
