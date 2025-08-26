import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBody, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { Request } from 'express';
import { UserSelect } from 'src/database/schema';
import { Protected, User } from './auth.decorator';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Login a system user
   *
   * @remarks
   * Login a system user using its credentials (email, password)
   *
   * It generates an `access_token` and returns it
   *
   * @throws {400} Invalid credentials
   */
  @UseGuards(AuthGuard('local'))
  @Post('login')
  @ApiBody({ type: LoginDTO })
  @ApiCreatedResponse({
    description: 'Login successful',
    example: {
      access_token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ODMsInVzZXJuYW1lIjoiVXNlciIsImVtYWlsIjoidXNlckBnbWFpbC5jb20iLCJpc0FkbWluIjpmYWxzZSwic3ViIjo4MywiaWF0IjoxNzU2MjA5Njg2LCJleHAiOjE3NTYyOTYwODZ9.p1U9GGRkv6IvaZzxXqjDX6Dj5Y48_EyLA8Q4QICae-Q',
    },
  })
  async loginUser(@Req() req: Request) {
    const user = req.user as UserSelect;
    const token = await this.authService.generateToken({
      ...user,
      sub: user.id,
    });
    return { access_token: token };
  }

  /**
   * Get logged in user info
   *
   * @remarks Use this endpoint to fetch user info or to test login state
   */
  @Get('me')
  @Protected()
  @ApiOkResponse({
    description: 'User info',
    example: {
      id: 1,
      username: 'John Doe',
      email: 'jdoe99@example.com',
      isAdmin: false,
    },
  })
  userInfo(@User() user: UserSelect) {
    return user;
  }
}
