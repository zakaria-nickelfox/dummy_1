import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly mailFrom: string;

  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {
    this.mailFrom = this.configService.get<string>('MAIL_FROM') ?? '"No Reply" <no-reply@example.com>';
  }

  async sendWelcome(to: string, name: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to: to,
        from: this.mailFrom,
        subject: 'Welcome to my_app_12!',
        template: 'welcome', // Name of the .hbs file without extension
        context: {
          name: name,
          appName: 'my_app_12',
        },
      });
      this.logger.log(`Welcome email sent to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send welcome email to ${to}`, (error as Error).stack); // Rule 3
    }
  }

  async sendPasswordReset(to: string, name: string, resetLink: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to: to,
        from: this.mailFrom,
        subject: 'Password Reset Request for my_app_12',
        template: 'password-reset',
        context: {
          name: name,
          resetLink: resetLink,
          appName: 'my_app_12',
        },
      });
      this.logger.log(`Password reset email sent to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send password reset email to ${to}`, (error as Error).stack); // Rule 3
    }
  }

  async sendNotification(to: string, subject: string, message: string, name?: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to: to,
        from: this.mailFrom,
        subject: subject,
        template: 'notification', // Assuming a generic notification template
        context: {
          name: name || 'User',
          message: message,
          appName: 'my_app_12',
        },
      });
      this.logger.log(`Notification email sent to ${to} with subject: ${subject}`);
    } catch (error) {
      this.logger.error(`Failed to send notification email to ${to} with subject: ${subject}`, (error as Error).stack); // Rule 3
    }
  }
}
