import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();

    return next.handle().pipe(
      map((data) => {
        // Support custom response structure from service
        if (data?.message && data?.data) {
          return {
            status: response.statusCode,
            message: data.message,
            data: data.data,
          };
        }

        return {
          status: response.statusCode,
          message: 'Success',
          data,
        };
      }),
    );
  }
}