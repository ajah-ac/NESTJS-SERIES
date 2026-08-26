import { Injectable } from '@nestjs/common';
import { plainToClass } from 'class-transformer';
import { SerializedUser, User } from 'src/users/types';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      username: 'ajah',
      password: 'ajah',
    },
    {
      username: 'anson',
      password: 'anson',
    },
    {
      username: 'diana',
      password: 'dd',
    },
    {
      username: 'john',
      password: 'johnny',
    },
  ];
  getUsers() {
    return this.users.map((user) => new SerializedUser(user));
  }
  getUserByUserName(username: string) {
    return this.users.find((user) => user.username === username);
  }
}
