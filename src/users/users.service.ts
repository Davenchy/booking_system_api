import { ConflictException, Injectable } from '@nestjs/common';
import { hash } from 'bcrypt';
import { DB } from 'src/database/database.decorator';
import { users } from 'src/database/schema';
import { CreateUserDTO } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@DB() private readonly db: DB) {}

  async create(body: CreateUserDTO) {
    const user = await this.findByEmail(body.email);
    if (user) throw new ConflictException('User already exists');

    const hashedPassword = await hash(body.password, 10);
    return this.db
      .insert(users)
      .values({
        ...body,
        hashedPassword,
      })
      .returning({
        id: users.id,
      })
      .then((res) => res[0]);
  }

  findByEmail(email: string) {
    return this.db.query.users.findFirst({
      where: (users, { eq }) => eq(users.email, email),
    });
  }
}
