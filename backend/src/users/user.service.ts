import { Injectable } from '@nestjs/common';
import { User } from './user.model';

@Injectable()
export class UserService {
  private users = new Map<number, User>();

  find(userId: number): User | undefined {
    return this.users.get(userId);
  }

  createOrUpdate(userId: number, data: Partial<User>) {
    const existing = this.users.get(userId);

    const updated: User = {
      userId,
      ...existing,
      ...data,
    };

    this.users.set(userId, updated);

    return updated;
  }

  setSteamHex(userId: number, steamHex: string) {
    return this.createOrUpdate(userId, { steamHex });
  }
}