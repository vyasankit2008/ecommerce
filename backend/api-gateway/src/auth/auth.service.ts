import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
  ) {}

  async register(dto) {
    const hash = await bcrypt.hash(dto.password, 10);

    const user = await this.users.create({
      name: dto.name,
      email: dto.email,
      password: hash,
      role: dto.role ?? 'USER',
    });

    return {
      message: 'Registered',
      id: user.id,
    };
  }

  async login(dto) {
    const user = await this.users.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException();

    const match = await bcrypt.compare(dto.password, user.password);
    if (!match) throw new UnauthorizedException();

    return {
      accessToken: this.jwt.sign({
        id: user.id,
        role: user.role,
      }),

      user: {
        id: user.id,
        role: user.role,
      },
    };
  }
}
