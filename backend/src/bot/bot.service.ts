import { Injectable } from '@nestjs/common';
import { UserService } from '../users/user.service';

@Injectable()
export class BotService {

  constructor(
    private readonly userService: UserService,
  ) {}

  async handleMessage(update: any) {
    console.log(this.userService);
    
    const message = update?.message;

    const text = message?.text;
    const userId = message?.from?.id;
    const chatId = message?.chat?.id;

    console.log('📩 New Message:', {
      text,
      userId,
      chatId,
    });

    // فعلاً فقط جواب ساده
    if (text === '/start') {
      return {
        ok: true,
        reply: 'سلام 👋\nلطفاً Steam Hex خودت رو ارسال کن.',
      };
    }

    if (text === 'سلام') {
      return {
        ok: true,
        reply: 'سلام 👋 سیستم فعاله',
      };
    }

    return { ok: true };
  }
}