import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async createUser(createUserDto: CreateUserDto) {
    const user = await this.userModel.create(createUserDto);
    return user.save();
  }

  async findAllUsers() {
    const users = await this.userModel.find();
    return users;
  }

  async findUser(id: number) {
    const user = await this.userModel.findById(id);
    if(!user) { throw new NotFoundException('User not found')}
    return user;
  }

  updateUser(id: number, updateUserDto: UpdateUserDto) {
    return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true});
  }

  removeUser(id: number) {
    return this.userModel.findByIdAndDelete(id);
  }
}
