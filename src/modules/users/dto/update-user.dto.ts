import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from '@modules/users/dto/create-user.dto'; // Rule 25

export class UpdateUserDto extends PartialType(CreateUserDto) {}
