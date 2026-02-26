import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsUUID } from 'class-validator'; // Rule 36

export class SendNotificationDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsBoolean()
  sendEmail?: boolean;

  @IsOptional()
  @IsUUID()
  targetUserId?: string; // Optional: if sending to a specific user by admin
}
