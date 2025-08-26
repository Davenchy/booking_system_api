import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsStrongPassword,
  MinLength,
} from 'class-validator';

export class CreateUserDTO {
  /**
   * @example "davenchy"
   */
  @IsString()
  @MinLength(3)
  username: string;

  /**
   * @example "user@example.com"
   */
  @IsEmail({}, { message: 'invalid email address' })
  email: string;

  /**
   * Password must be strong!
   * - At least 8 characters long.
   * - At least one lowercase letter.
   * - At least one uppercase letter.
   * - At least one number.
   * - At least one special character.
   *
   * @example "@Password123456"
   */
  @IsStrongPassword()
  password: string;

  /**
   * A User account could be an admin or a stuff member.
   *
   * If you are looking for a regular user account look for the **Client** account.
   */
  @IsOptional()
  @IsBoolean()
  isAdmin?: boolean = false;
}
