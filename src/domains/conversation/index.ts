import type { ParsedTelegramEvent } from '@/service/telegram/inbound/index.js';

type NewMessageEvent = Extract<ParsedTelegramEvent, { event: 'new_message' }>;

export async function handleNewMessageWebhook(newMessage: NewMessageEvent) {
  if (newMessage.type !== 'text') return await handleUnsuportedMessageType();

  console.log('received new text message', newMessage.data.message.text);

  return;
}

async function handleUnsuportedMessageType() {}
