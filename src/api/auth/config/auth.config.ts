// import { IsMs } from '@/decorators/validators/is-ms.decorator';
import validateConfig from '@/utils/validate-config';
import { registerAs } from '@nestjs/config';
import { IsNotEmpty, IsString } from 'class-validator';
import { AuthConfig } from './auth-config.type';

class EnvironmentVariablesValidator {
    @IsString()
    @IsNotEmpty()
    AUTH_JWT_SECRET: string;

    @IsString()
    @IsNotEmpty()
    // @IsMs()
    AUTH_JWT_TOKEN_EXPIRES_IN: string;

    @IsString()
    @IsNotEmpty()
    AUTH_REFRESH_SECRET: string;

    @IsString()
    @IsNotEmpty()
    // @IsMs()
    AUTH_REFRESH_TOKEN_EXPIRES_IN: string;

    @IsString()
    @IsNotEmpty()
    AUTH_FORGOT_SECRET: string;

    @IsString()
    @IsNotEmpty()
    // @IsMs()
    AUTH_FORGOT_TOKEN_EXPIRES_IN: string;

    @IsString()
    @IsNotEmpty()
    AUTH_CONFIRM_EMAIL_SECRET: string;

    @IsString()
    @IsNotEmpty()
    // @IsMs()
    AUTH_CONFIRM_EMAIL_TOKEN_EXPIRES_IN: string;
}

export default registerAs<AuthConfig>('auth', () => {
    console.info(`Register AuthConfig from environment variables`);
    validateConfig(process.env, EnvironmentVariablesValidator);

    return {
        secret: process.env.AUTH_JWT_SECRET || 'default-secret',
        expires: process.env.AUTH_JWT_TOKEN_EXPIRES_IN || '1h',
        refreshSecret:
            process.env.AUTH_REFRESH_SECRET || 'default-refresh-secret',
        refreshExpires: process.env.AUTH_REFRESH_TOKEN_EXPIRES_IN || '7d',
        forgotSecret: process.env.AUTH_FORGOT_SECRET || 'default-forgot-secret',
        forgotExpires: process.env.AUTH_FORGOT_TOKEN_EXPIRES_IN || '1h',
        confirmEmailSecret:
            process.env.AUTH_CONFIRM_EMAIL_SECRET ||
            'default-confirm-email-secret',
        confirmEmailExpires:
            process.env.AUTH_CONFIRM_EMAIL_TOKEN_EXPIRES_IN || '1h',
    };
});
