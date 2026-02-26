import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm'; // Rule 8
import { User } from '@modules/users/entities/user.entity';
import { CreateUserDto } from '@modules/users/dto/create-user.dto';
import { UpdateUserDto } from '@modules/users/dto/update-user.dto';
import { Role } from '@modules/users/entities/role.entity';
import { RoleEnum } from '@common/enums/role.enum';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly rolesRepository: Repository<Role>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const passwordHash = await bcrypt.hash(createUserDto.password, 10);

    const user = this.usersRepository.create({ // Rule 7, 48
      email: createUserDto.email,
      passwordHash: passwordHash,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      isActive: true,
    });

    if (createUserDto.roles && createUserDto.roles.length > 0) { // Rule 51
      const roles = await this.rolesRepository.find({
        where: { name: In(createUserDto.roles.map((r: RoleEnum) => r as any)) }, // Rule 27, 17
      });
      user.roles = roles;
    } else {
      // Assign default 'VIEWER' role if no roles are specified
      const viewerRole = await this.rolesRepository.findOne({ where: { name: RoleEnum.VIEWER as any } }); // Rule 17
      if (viewerRole) {
        user.roles = [viewerRole];
      }
    }

    return this.usersRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find({ relations: ['roles'] });
  }

  async findOne(id: string): Promise<User | null> { // Rule 6
    return this.usersRepository.findOne({ where: { id }, relations: ['roles'] });
  }

  async findByEmail(email: string): Promise<User | null> { // Rule 6
    return this.usersRepository.findOne({ where: { email }, relations: ['roles'] });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    let user = await this.findOne(id);
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }

    // Rule 34: Do not merge DTOs with relations directly. Assign scalar properties.
    if (updateUserDto.email) user.email = updateUserDto.email;
    if (updateUserDto.firstName) user.firstName = updateUserDto.firstName;
    if (updateUserDto.lastName) user.lastName = updateUserDto.lastName;
    if (updateUserDto.isActive !== undefined) user.isActive = updateUserDto.isActive;

    if (updateUserDto.password) {
      user.passwordHash = await bcrypt.hash(updateUserDto.password, 10);
    }

    if (updateUserDto.roles && updateUserDto.roles.length > 0) { // Rule 51
      const roles = await this.rolesRepository.find({
        where: { name: In(updateUserDto.roles.map((r: RoleEnum) => r as any)) }, // Rule 27, 17
      });
      user.roles = roles;
    } else if (updateUserDto.roles && updateUserDto.roles.length === 0) {
      user.roles = []; // Clear roles if an empty array is provided
    }

    return this.usersRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
  }
}
