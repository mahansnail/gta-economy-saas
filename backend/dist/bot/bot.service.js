"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotService = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("../users/user.service");
let BotService = class BotService {
    constructor(userService) {
        this.userService = userService;
    }
    async handleMessage(update) {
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
};
exports.BotService = BotService;
exports.BotService = BotService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_service_1.UserService])
], BotService);
