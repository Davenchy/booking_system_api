import { Body, Controller, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiCreatedResponse } from '@nestjs/swagger';
import { CreateUserDTO } from './dto/create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create a new system user
   *
   * @remarks
   * System user accounts are created to manage and control the system.
   *
   * Only admin users can create another users `[not implemented yet!]`
   *
   * The first admin user must be created from the command line.
   *
   * @throws {409} the user already exists
   */
  @Post()
  @ApiCreatedResponse({
    description: 'The user has been successfully created.',
    example: { id: 1 },
  })
  @ApiBadRequestResponse({
    description: 'Invalid request body',
    example: {
      message: [
        'username must be longer than or equal to 3 characters',
        'username must be a string',
        'invalid email address',
        'password is not strong enough',
      ],
      error: 'Bad Request',
      statusCode: 400,
    },
  })
  create(@Body() body: CreateUserDTO) {
    return this.usersService.create(body);
  }
}
