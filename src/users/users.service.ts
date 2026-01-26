import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dtos/update-user.dto';
import { CreateUserDto } from './dtos/create-user.dto';
import { v4 as uuid } from 'uuid';
import { UserResponseDto } from './dtos/user-response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userReopsitory: Repository<User>
  ) { }
  // private users: User[] = [];

  async findUsers(): Promise<User[]> {
    return await this.userReopsitory.find();
  }

  async findUserById(id: number): Promise<UserResponseDto> {
    const user = await this.userReopsitory.findOneBy({ id })
    if (!user) {
      throw new NotFoundException(`Not found user ${id}`);
    }
    return new UserResponseDto(user);
  }

  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const newUser = await this.userReopsitory.create(createUserDto)
    const savedUser = await this.userReopsitory.save(newUser)

    return new UserResponseDto(savedUser);
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    // 1) find the element index that we want to update
    const user = await this.findUserById(id)
    if (!user) {
      throw new NotFoundException(`Not found user ${id}`);
    }
    // 2) update the element
    const updatedUser = await this.userReopsitory.save({ ...user, ...updateUserDto })

    return new UserResponseDto(updatedUser);
  }

  async deleteUser(id: number): Promise<void> {
    await this.userReopsitory.delete({ id })
  }
}
