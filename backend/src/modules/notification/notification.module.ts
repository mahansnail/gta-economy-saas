import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { NotificationService } from './notification.service';
import { BaleProvider } from './bale.provider';
import { NotificationController } from './notification.controller';

@Module({
  imports: [HttpModule],
  controllers: [NotificationController],
  providers: [NotificationService, BaleProvider],
  exports: [NotificationService],
})

export class NotificationModule {}