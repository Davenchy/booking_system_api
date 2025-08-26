import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsStrongPassword,
  MinLength,
} from 'class-validator';

export class CreateUserDTO {
  @IsString()
  @MinLength(3)
  username: string;

  @IsEmail({}, { message: 'invalid email address' })
  email: string;

  @IsStrongPassword()
  password: string;

  @IsOptional()
  @IsBoolean()
  isAdmin?: boolean = false;
}
