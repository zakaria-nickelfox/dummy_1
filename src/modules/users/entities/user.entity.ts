import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Role } from '@modules/users/entities/role.entity'; // Rule 25

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Rule 1

  @Column({ unique: true })
  email: string; // Rule 1

  @Column({ name: 'password_hash' })
  passwordHash: string; // Rule 1

  @Column({ nullable: true, name: 'first_name' })
  firstName: string; // Rule 1

  @Column({ nullable: true, name: 'last_name' })
  lastName: string; // Rule 1

  @Column({ default: true, name: 'is_active' })
  isActive: boolean; // Rule 1

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date; // Rule 1

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date; // Rule 1

  @ManyToMany(() => Role, (role: Role) => role.users, { eager: true }) // Rule 4, eager load roles
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: Role[]; // Rule 1
}
