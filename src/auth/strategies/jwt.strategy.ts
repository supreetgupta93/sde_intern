// src/auth/strategies/jwt.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || '6a527c40e752a2fd33620323b398ee610173f2ae6d923d07244df98693f09a7677555c98372a38e294f936fa7cf4f6725553b0504b7c52ab8a26045228517fde',
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email };
  }
}