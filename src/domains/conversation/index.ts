import { agent } from '@/agents/main/index.js';
import type { ParsedTelegramEvent } from '@/service/telegram/inbound/index.js';
import { Telegram } from '@/service/telegram/index.js';
import type {
  RichMarkdownOutboundMessage,
  TextOutboundMessage,
} from '@/service/telegram/telegram.types.js';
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
    return await handleUnsupportedMessageType(telegramChatId);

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
  if (webhook.data.message.text === '/start')
    return await handleStartCommand(telegramChatId);

  const messages = [...chatSession.context.messages];

  const newModelMessage: ModelMessage = {
    role: 'user',
    content: webhook.data.message.text,
  };

  messages.push(newModelMessage);

  const result = await agent
    .generate({
      messages,
      options: {
        contact: { displayName: contact.name },
      },
    })
    .catch(async error => {
      await handleServiceError(telegramChatId, error);
      return null;
    });

  if (!result) return;

  messages.push(...result.responseMessages);

  await updateChatSessionContext({
    chatSessionId: chatSession.id,
    newContext: { ...chatSession.context, messages },
  });

  const response: RichMarkdownOutboundMessage = {
    content: { type: 'rich_markdown', markdown: result.text },
  };

  const deliveries = await telegram.sendMessages(response, {
    chatId: telegramChatId,
  });

  for (const [error] of deliveries) {
    if (error) {
      console.error(
        '[conversation_reply]',
        error instanceof Error ? error.message : 'Telegram delivery failed',
      );
    }
  }

  return;
}

async function handleUnsupportedMessageType(telegramChatId: string) {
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
      text: 'Unknown error',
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

async function handleStartCommand(telegramChatId: string) {
  const responseMessage: TextOutboundMessage = {
    content: {
      type: 'text',
      text: `This is a demo application by Luis Gabriel for a junior developer role at The Agile Monkeys.

The idea was to build a simple Telegram chatbot for a fictional shopping mall company named Monkey Malls. It's inspired by AI Findr and my years of experience at Multiplan.

Sample messages:
- “Where is Nike at Oakwood Centre?”
- “Is there a Waterstones at Brookside Gardens?”
- “What movies are showing at Summit Plaza?”
- “What time do stores close at Brookside Square on Sundays?”

Hope you like it.

Full source at: https://github.com/luisgabrielm/malls-demo-proj`,
    },
  };

  await telegram.sendMessages(responseMessage, { chatId: telegramChatId });
}
