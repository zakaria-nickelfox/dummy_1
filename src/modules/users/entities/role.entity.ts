import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany } from 'typeorm';
import { User } from '@modules/users/entities/user.entity'; // Rule 25
import { RoleEnum } from '@common/enums/role.enum'; // Rule 25

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Rule 1

  @Column({ unique: true, type: 'varchar' }) // Explicitly define type as varchar to match RoleEnum string values
  name: RoleEnum; // Rule 1

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date; // Rule 1

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date; // Rule 1

  @ManyToMany(() => User, (user: User) => user.roles) // Rule 4
  users: User[]; // Rule 1
}
