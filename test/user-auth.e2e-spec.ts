import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from 'src/database/database.service';
import { CreateUserDTO } from 'src/users/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

const SAMPLE_USER: CreateUserDTO = {
  username: 'User',
  email: 'user@gmail.com',
  password: '@User123456',
};

describe('Users Auth (e2e)', () => {
  let app: INestApplication;

  const createUser = () => app.get(UsersService).create(SAMPLE_USER);
  const resetDB = () => app.get(DatabaseService).reset();

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    await resetDB();
    await createUser();
  });

  it('POST /users - create new user - (invalid body)', () => {
    return request(app.getHttpServer())
      .post('/users')
      .expect(400)
      .expect((res) => console.log(res.body));
  });

  it('POST /users - create new user', async () => {
    await resetDB();
    return request(app.getHttpServer())
      .post('/users')
      .send(SAMPLE_USER)
      .expect(201)
      .expect((res) =>
        expect(res.body).toEqual(
          expect.objectContaining({
            id: expect.any(Number),
          }),
        ),
      )
      .expect((res) => console.log(res.body));
  });

  it('POST /users - (unique email)', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send(SAMPLE_USER)
      .expect(409)
      .expect((res) =>
        expect(res.body).toEqual(
          expect.objectContaining({
            message: expect.any(String),
          }),
        ),
      )
      .expect((res) => console.log(res.body));
  });

  it('POST /auth/login - login user (invalid credentials)', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .expect(401)
      .expect((res) => console.log(res.body));
  });

  it('POST /auth/login - login user', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'user@gmail.com',
        password: '@User123456',
      })
      .expect(201)
      .expect((res) => console.log(res.body));
  });

  it('POST /auth/me - login and get user info (invalid/no token)', async () => {
    return request(app.getHttpServer())
      .get('/auth/me')
      .expect(401)
      .expect((res) => console.log(res.body));
  });

  it('POST /auth/me - login and get user info', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'user@gmail.com',
        password: '@User123456',
      })
      .expect(201)
      .expect((res) =>
        expect(res.body).toEqual(
          expect.objectContaining({
            access_token: expect.any(String),
          }),
        ),
      );

    const token = res.body.access_token as string;
    return request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .expect((res) =>
        expect(res.body).toEqual(
          expect.objectContaining({
            id: expect.any(Number),
            username: expect.any(String),
            email: expect.any(String),
          }),
        ),
      )
      .expect((res) => console.log(res.body));
  });
});
