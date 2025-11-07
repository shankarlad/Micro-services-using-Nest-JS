import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class UsersService {
  constructor(@Inject('USERS_CLIENT') private readonly usersClient:ClientProxy) {}
  create(createUserDto: CreateUserDto) {
    return this.usersClient.send('users.createUser',createUserDto);
  }

  findAll() {
    return this.usersClient.send('users.findAllUsers',{});
  }

  findOne(_id: string) {
    return this.usersClient.send('users.findOneUser',{_id});
  }


  update(id: string, updateUserDto: UpdateUserDto) {
    return this.usersClient.send('users.updateUser',{id,...updateUserDto});
  }

  remove(_id: string) {
    return this.usersClient.send('users.removeUser',{_id});
  }

  findOneByEmail(email: string) {
    return this.usersClient.send('users.findOneUserByEmail',email);
  }
}
