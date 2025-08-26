import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { JWTPayload } from './interfaces/jwt-payload';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;

    const isValidPassword = await compare(password, user.hashedPassword);
    delete user.hashedPassword;
    return isValidPassword ? user : null;
  }

  generateToken(payload: JWTPayload): Promise<string> {
    return this.jwtService.signAsync(payload);
  }
}
