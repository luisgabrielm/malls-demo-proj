import type { ParsedTelegramEvent } from '@/service/telegram/inbound/index.js';
import { getOrCreateActiveChatSession, getOrCreateContact } from './helpers.js';

type NewMessageEvent = Extract<ParsedTelegramEvent, { event: 'new_message' }>;

export async function handleNewMessageWebhook(newMessage: NewMessageEvent) {
  if (newMessage.type !== 'text') return await handleUnsuportedMessageType();

  const chatId = newMessage.data.message.chat.id.toString();

  const [contactFetchError, contact] = await getOrCreateContact({
    telegramId: chatId,
  });

  if (contactFetchError || !contact) return await handleServiceError();

  const [chatSessionFetchError, chatSession] =
    await getOrCreateActiveChatSession({
      contactId: contact.id,
    });

  if (chatSessionFetchError || !chatSession) return await handleServiceError();

  console.log({ contact });

  return;
}

async function handleUnsuportedMessageType() {}

async function handleServiceError() {}
