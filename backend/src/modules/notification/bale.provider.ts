import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class BaleProvider {
  constructor(private readonly http: HttpService) {}

  async sendMessage(chatId: string, text: string, token: string) {
    const url = `https://tapi.bale.ai/bot${token}/sendMessage`;

    const res = await firstValueFrom(
      this.http.post(url, {
        chat_id: chatId,
        text,
      }),
    );

    return res.data;
  }
}