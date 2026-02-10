import { config } from './config.js';

export async function sendTelegram(payload) {
  if (!config.enableTelegram) {
    console.log('Telegram disabled, skipping notification');
    return;
  }

  if (!config.telegramBotToken || !config.telegramChatId) {
    throw new Error('Telegram configuration incomplete');
  }

  const message = formatTelegramMessage(payload);

  const response = await fetch(
    `https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: config.telegramChatId,
        text: message,
        parse_mode: 'HTML',
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Telegram API error: ${response.status} ${error}`);
  }

  const result = await response.json();
  if (!result.ok) {
    throw new Error(`Telegram API error: ${result.description}`);
  }
}

function formatTelegramMessage(payload) {
  const lines = [
    '📚 <b>Новая заявка на сайте</b>',
    '',
    `👤 <b>Имя:</b> ${escapeHtml(payload.name)}`,
  ];

  if (payload.grade) {
    lines.push(`🎓 <b>Класс:</b> ${escapeHtml(payload.grade)}`);
  }

  if (payload.subject) {
    lines.push(`📖 <b>Предмет:</b> ${escapeHtml(payload.subject)}`);
  }

  if (payload.goal) {
    lines.push(`🎯 <b>Цель:</b> ${escapeHtml(payload.goal)}`);
  }

  lines.push(`📞 <b>Контакт:</b> ${escapeHtml(payload.contact)}`);

  if (payload.message) {
    lines.push('');
    lines.push(`💬 <b>Сообщение:</b>`);
    lines.push(escapeHtml(payload.message));
  }

  lines.push('');
  lines.push(`⏰ <i>${new Date().toLocaleString('ru-RU')}</i>`);

  return lines.join('\n');
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}