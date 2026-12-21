import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { timingSafeEqual } from 'crypto';
import { verifyToken, type TokenPayload } from '@algoguido/auth';

@Injectable()
export class ApiKeyOrJwtGuard implements CanActivate {
  private readonly jwtSecret: string;

  constructor(private readonly config: ConfigService) {
    this.jwtSecret = this.config.get<string>(
      'JWT_SECRET',
      'your-super-secret-jwt-key-change-in-production'
    );
  }

  private isValidApiKey(providedKey: string, expectedKey: string): boolean {
    const a = Buffer.from(providedKey);
    const b = Buffer.from(expectedKey);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // 1. Check x-api-key header (used by lead.algoguido.com)
    const rawApiKey = request.headers['x-api-key'];
    const providedApiKey = Array.isArray(rawApiKey) ? rawApiKey[0] : rawApiKey;
    const expectedApiKey =
      this.config.get<string>('LEAD_API_KEY') || process.env.LEAD_API_KEY;

    if (providedApiKey) {
      if (expectedApiKey && this.isValidApiKey(providedApiKey, expectedApiKey)) {
        request.user = {
          userId: 'lead-portal-service',
          email: 'lead@algoguido.com',
          role: 'ADMIN',
        };
        return true;
      }
      throw new UnauthorizedException('Invalid x-api-key');
    }

    // 2. Fallback to Bearer JWT (used by Admin Console)
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Missing x-api-key header or Bearer Authorization token'
      );
    }

    const token = authHeader.split(' ')[1];
    try {
      const decoded = verifyToken<TokenPayload>(token, this.jwtSecret);
      request.user = decoded;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired access token');
    }
  }
}
