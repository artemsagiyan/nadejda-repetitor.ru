import { config as dotenvConfig } from 'dotenv';

dotenvConfig();

export const config = {
  port: process.env.PORT || 3000,
  enableTelegram: process.env.ENABLE_TELEGRAM === 'true',
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
  telegramChatId: process.env.TELEGRAM_CHAT_ID,
  rateLimitPerMinute: parseInt(process.env.RATE_LIMIT_PER_MINUTE) || 10,
};