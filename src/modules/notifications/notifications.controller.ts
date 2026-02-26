import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req, Query, DefaultValuePipe, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { NotificationsService } from '@modules/notifications/notifications.service';
import { SendNotificationDto } from '@modules/notifications/dto/send-notification.dto';
import { JwtAuthGuard } from '@modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@modules/auth/guards/roles.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RoleEnum } from '@common/enums/role.enum';
import { Request as ExpressRequest } from 'express'; // Rule 10
import { User } from '@modules/users/entities/user.entity'; // Rule 25
import { Notification } from '@modules/notifications/entities/notification.entity'; // Rule 25
import { Pagination } from 'nestjs-typeorm-paginate';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('send')
  @Roles(RoleEnum.ADMIN) // Only admins can send notifications to specific users
  async sendNotification(@Req() req: ExpressRequest, @Body() sendNotificationDto: SendNotificationDto): Promise<Notification> { // Rule 32
    const user = req.user as User;
    // For simplicity, assuming sendNotificationDto contains targetUserId.
    // In a real app, this would be more complex (e.g., send to all, send to specific roles, etc.)
    // For now, let's assume admin sends to themselves or a specific user ID in the DTO.
    // If targetUserId is not provided, it sends to the admin themselves.
    const targetUserId = sendNotificationDto.targetUserId || user.id;
    return this.notificationsService.sendNotification(sendNotificationDto, targetUserId);
  }

  @Get()
  async findAll(
    @Req() req: ExpressRequest, // Rule 32
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page = 1,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit = 10,
  ): Promise<Pagination<Notification>> {
    const user = req.user as User;
    limit = limit > 100 ? 100 : limit; // Max limit
    return this.notificationsService.findAll(user.id, { page, limit });
  }

  @Patch(':id/read')
  async markAsRead(@Req() req: ExpressRequest, @Param('id') id: string): Promise<Notification> { // Rule 32
    const user = req.user as User;
    return this.notificationsService.markAsRead(id, user.id);
  }
}
