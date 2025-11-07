import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UsersRepository){}
  async create(createUserDto: CreateUserDto) {
    return this.userRepository.create(createUserDto);
  }

  async findAll() {
    return this.userRepository.findAll({});
  }

  findOne(_id: string) {
    return  this.userRepository.findOneById({_id});
  }

  update(_id: string, updateUserDto: UpdateUserDto) {
    return this.userRepository.findOneAndUpdate({_id},{$set:updateUserDto});
  }

  remove(_id: string) {
    return this.userRepository.findOneAndDelete({_id});
  }

  findOneByEmail(email: string) {
    return this.userRepository.findOne({email});
  }
}
