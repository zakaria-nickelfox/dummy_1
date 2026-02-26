import { Injectable, UnauthorizedException, Logger } from '@nestjs/common'; // Rule 16
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '@modules/users/users.service';
import { User } from '@modules/users/entities/user.entity'; // Rule 25
import { Role } from '@modules/users/entities/role.entity'; // Rule 37

export interface JwtPayload {
  email: string;
  sub: string;
  roles: string[]; // Array of role names
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret) {
      throw new Error('JWT_SECRET env var is not set. Add it to .env'); // Rule 26
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: JwtPayload): Promise<User> {
    const user = await this.usersService.findOne(payload.sub);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    // Ensure roles are correctly assigned to the user object
    // The user entity has eager loaded roles, so it should be populated
    // If payload.roles is used, ensure it matches the entity structure
    if (!user.roles || user.roles.length === 0) {
      this.logger.warn(`User ${user.id} has no roles assigned.`);
    }

    // Rule 38: Ensure user.roles is correctly typed as Role[]
    // Since User entity has eager loaded roles, user.roles should already be Role[]
    // No need to map payload.roles to partial objects.
    return user;
  }
}
