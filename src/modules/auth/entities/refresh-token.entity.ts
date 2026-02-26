import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '@modules/users/entities/user.entity'; // Rule 25

@Entity('refresh_tokens')
export class RefreshToken {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Rule 1

  @Column({ name: 'user_id' })
  userId: string; // Rule 1

  @Column({ unique: true })
  token: string; // Rule 1

  @Column({ name: 'expires_at' })
  expiresAt: Date; // Rule 1

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date; // Rule 1

  @ManyToOne(() => User, { onDelete: 'CASCADE', eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User; // Rule 1
}
