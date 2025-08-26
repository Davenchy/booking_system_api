import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { UserSelect } from 'src/database/schema';
import { Protected, User } from './auth.decorator';
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('login')
  async loginUser(@Req() req: Request) {
    const user = req.user as UserSelect;
    const token = await this.authService.generateToken({
      ...user,
      sub: user.id,
    });
    return { access_token: token };
  }

  @Get('me')
  @Protected()
  userInfo(@User() user: UserSelect) {
    return user;
  }
}
