import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '@modules/users/entities/user.entity'; // Rule 25

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Rule 1

  @Column({ name: 'user_id' })
  userId: string; // Rule 1

  @Column()
  title: string; // Rule 1

  @Column('text')
  message: string; // Rule 1

  @Column({ default: false })
  read: boolean; // Rule 1

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date; // Rule 1

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date; // Rule 1

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User; // Rule 1
}
