import { Injectable } from '@nestjs/common';
import { BaleProvider } from './bale.provider';

@Injectable()
export class NotificationService {
  constructor(private readonly bale: BaleProvider) {}

  async testSend() {
    const token = process.env.BALE_BOT_TOKEN;

    return this.bale.sendMessage(
      "2038401821",
      "🚨 Overseer Test\nربات با موفقیت وصل شد.",
      token,
    );
  }
}