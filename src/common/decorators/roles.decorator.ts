import { SetMetadata } from '@nestjs/common';
import { RoleEnum } from '@common/enums/role.enum'; // Rule 25

export const ROLES_KEY = 'roles';
export const Roles = (...roles: RoleEnum[]) => SetMetadata(ROLES_KEY, roles);
