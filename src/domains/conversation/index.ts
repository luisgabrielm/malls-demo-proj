import { agent } from '@/agents/main/index.js';
import type { ParsedTelegramEvent } from '@/service/telegram/inbound/index.js';
import { Telegram } from '@/service/telegram/index.js';
import type { TextOutboundMessage } from '@/service/telegram/telegram.types.js';
import type { ModelMessage } from 'ai';
import {
  closeChatSession,
  getOrCreateActiveChatSession,
  getOrCreateContact,
  updateChatSessionContext,
} from './helpers.js';

const telegram = new Telegram();

type NewMessageEvent = Extract<ParsedTelegramEvent, { event: 'new_message' }>;
export async function handleNewMessageWebhook(webhook: NewMessageEvent) {
  const telegramChatId = webhook.data.message.chat.id.toString();

  if (webhook.type !== 'text')
    return await handleUnsuportedMessageType(telegramChatId, webhook.type);

  const [contactFetchError, contact] = await getOrCreateContact({
    telegramId: telegramChatId,
    displayName: webhook.data.message.chat.first_name,
  });

  if (contactFetchError || !contact)
    return await handleServiceError(telegramChatId, contactFetchError);

  const [chatSessionFetchError, chatSession] =
    await getOrCreateActiveChatSession({
      contactId: contact.id,
    });

  if (chatSessionFetchError || !chatSession)
    return await handleServiceError(telegramChatId, chatSessionFetchError);

  if (webhook.data.message.text === '/reset')
    return await handleContextReset(telegramChatId, chatSession.id);

  const messages = [...chatSession.context.messages];

  const newModelMessage: ModelMessage = {
    role: 'user',
    content: webhook.data.message.text,
  };

  messages.push(newModelMessage);

  const result = await agent.generate({
    messages,
    options: {
      contact: { displayName: contact.name },
    },
  }).catch(async error => {
    await handleServiceError(telegramChatId, error);
    return null;
  });

  if (!result) return;

  messages.push(...result.responseMessages);

  await updateChatSessionContext({
    chatSessionId: chatSession.id,
    newContext: { ...chatSession.context, messages },
  });

  const response: TextOutboundMessage = {
    content: { type: 'text', text: result.text },
  };

  await telegram.sendMessages(response, { chatId: telegramChatId });

  return;
}

async function handleUnsuportedMessageType(
  telegramChatId: string,
  type: string,
) {
  const responseMessage: TextOutboundMessage = {
    content: {
      type: 'text',
      text: "I'm sorry. I can only handle text messages at the moment",
    },
  };

  await telegram.sendMessages(responseMessage, { chatId: telegramChatId });
}

async function handleServiceError(telegramChatId: string, error: unknown) {
  console.error(error);

  const responseMessage: TextOutboundMessage = {
    content: {
      type: 'text',
      text: 'Unkown error',
    },
  };

  await telegram.sendMessages(responseMessage, { chatId: telegramChatId });
}

async function handleContextReset(
  telegramChatId: string,
  chatSessionId: number,
) {
  await closeChatSession(chatSessionId);

  const responseMessage: TextOutboundMessage = {
    content: {
      type: 'text',
      text: 'Active chat session closed. Next message will ignore previous ones',
    },
  };

  await telegram.sendMessages(responseMessage, { chatId: telegramChatId });
}
