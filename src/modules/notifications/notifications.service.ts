import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from '@modules/notifications/entities/notification.entity';
import { SendNotificationDto } from '@modules/notifications/dto/send-notification.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { NotificationEvent } from '@modules/notifications/events/notification.event';
import { IPaginationOptions, Pagination, paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectRepository(Notification)
    private readonly notificationsRepository: Repository<Notification>,
    private eventEmitter: EventEmitter2,
  ) {}

  async sendNotification(sendNotificationDto: SendNotificationDto, userId: string): Promise<Notification> {
    const notification = this.notificationsRepository.create({
      userId: userId,
      title: sendNotificationDto.title,
      message: sendNotificationDto.message,
      read: false,
    });

    const savedNotification = await this.notificationsRepository.save(notification);

    // Dispatch event for in-app and email notifications
    this.eventEmitter.emit(
      'notification.sent',
      new NotificationEvent({ // Rule 39, 44
        notification: savedNotification,
        sendEmail: sendNotificationDto.sendEmail ?? false, // Rule 44
      }),
    );

    return savedNotification;
  }

  async findAll(userId: string, options: IPaginationOptions): Promise<Pagination<Notification>> {
    const queryBuilder = this.notificationsRepository.createQueryBuilder('notification');
    queryBuilder.where('notification.userId = :userId', { userId });
    queryBuilder.orderBy('notification.createdAt', 'DESC');
    return paginate<Notification>(queryBuilder, options);
  }

  async markAsRead(id: string, userId: string): Promise<Notification> {
    let notification: Notification | null = await this.notificationsRepository.findOne({ where: { id, userId } }); // Rule 33
    if (!notification) {
      throw new NotFoundException(`Notification with ID "${id}" not found for user "${userId}"`);
    }

    notification.read = true;
    return this.notificationsRepository.save(notification);
  }
}
