import { Controller, Get } from '@nestjs/common';
import { NotificationService } from './notification.service';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notification: NotificationService) {}

  @Get('test-bale')
  testBale() {
    return this.notification.testSend();
  }
}