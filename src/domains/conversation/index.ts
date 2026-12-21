import { agent } from '@/agents/main/index.js';
import type { ParsedTelegramEvent } from '@/service/telegram/inbound/index.js';
import { Telegram } from '@/service/telegram/index.js';
import type { TextOutboundMessage } from '@/service/telegram/telegram.types.js';
import type { ModelMessage } from 'ai';
import { getOrCreateActiveChatSession, getOrCreateContact } from './helpers.js';

const telegram = new Telegram();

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

  const newModelMessage: ModelMessage = {
    role: 'user',
    content: newMessage.data.message.text,
  };

  // update session context
  // build context

  // transformar em stream -> considerar como fazer isso com o telegram
  // pode ser um bom exemplo de desenvolvimento agentico
  const result = await agent.generate({
    messages: [newModelMessage],
  });

  // update session context

  console.log({ result });

  const response: TextOutboundMessage = {
    content: { type: 'text', text: result.text },
  };

  await telegram.sendMessages(response, { chatId });

  return;
}

async function handleUnsuportedMessageType() {}

async function handleServiceError() {}
