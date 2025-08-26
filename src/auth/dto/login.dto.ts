import { IsEmail, IsStrongPassword } from 'class-validator';

export class LoginDTO {
  /**
   * @example "user@example.com"
   */
  @IsEmail()
  email: string;

  /**
   * @example "@Password123456"
   */
  @IsStrongPassword()
  password: string;
}
