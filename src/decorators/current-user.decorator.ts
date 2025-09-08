import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

export const CurrentUser = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest<Request>();
        const user = request['user']; // request['user'] is set in the AuthGuard

        console.log('CurrentUser Decorator - user:', user);

        return data ? user?.[data] : user;
    },
);
