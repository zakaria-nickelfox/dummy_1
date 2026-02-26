import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationEvent } from '@modules/notifications/events/notification.event';
import { MailService } from '@modules/mail/mail.service';
import { UsersService } from '@modules/users/users.service';
import { Notification } from '@modules/notifications/entities/notification.entity';

@Injectable()
export class NotificationListener {
  private readonly logger = new Logger(NotificationListener.name);

  constructor(
    private readonly mailService: MailService,
    private readonly usersService: UsersService,
  ) {}

  @OnEvent('notification.sent')
  async handleNotificationSentEvent(event: NotificationEvent) {
    const notification: Notification = event.payload.notification;
    const sendEmail: boolean = event.payload.sendEmail;

    this.logger.log(`Notification received for user ${notification.userId}: ${notification.title}`);

    if (sendEmail) {
      const user = await this.usersService.findOne(notification.userId);
      if (user) {
        try {
          await this.mailService.sendNotification(
            user.email,
            notification.title,
            notification.message,
            user.firstName || user.email,
          );
          this.logger.log(`Email notification sent to ${user.email}`);
        } catch (error) {
          this.logger.error(`Failed to send email notification to ${user.email}`, (error as Error).stack); // Rule 3
        }
      } else {
        this.logger.warn(`User ${notification.userId} not found for email notification.`);
      }
    }
  }
}
