import { createMessageRequest } from './helpers/sender.js';
import type { OutboundMessage, TelegramDestination } from './telegram.types.js';

const TELEGRAM_API_TOKEN = process.env.TELEGRAM_API_TOKEN;

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

type TelegramApiResponse<TResult> =
  | {
      ok: true;
      result: TResult;
    }
  | {
      ok: false;
      description: string;
      error_code: number;
      parameters?: {
        migrate_to_chat_id?: number;
        retry_after?: number;
      };
    };

export class Telegram {
  constructor() {
    if (!TELEGRAM_API_TOKEN)
      throw new Error('Missing TELEGRAM_API_TOKEN env var');
  }

  async test() {
    try {
      const response = await post('/getMe', {});
      return [null, response] as const;
    } catch (error) {
      console.error(
        `[telegram_test]`,
        error instanceof Error ? error.message : 'Unknown Telegram API error',
      );
      return [error] as const;
    }
  }

  async sendMessages(
    messages: OutboundMessage | OutboundMessage[],
    destination: TelegramDestination,
  ) {
    if (!Array.isArray(messages)) messages = [messages];
    const responseArray = [];
    for (const message of messages) {
      const response = await this.#sendMessageToTelegram(message, destination);
      responseArray.push(response);
      await sleep(500);
    }

    return responseArray;
  }

  async #sendMessageToTelegram(
    message: OutboundMessage,
    destination: TelegramDestination,
  ) {
    try {
      const request = createMessageRequest(message, destination);
      const res = await post(request.endpoint, request.body);
      return [null, res] as const;
    } catch (error) {
      console.error(
        `[#sendMessageToTelegram]`,
        error instanceof Error ? error.message : 'Unknown Telegram API error',
      );

      return [error, null] as const;
    }
  }
}

async function post<TResult>(path: string, body: unknown): Promise<TResult> {
  const url = `https://api.telegram.org/bot${TELEGRAM_API_TOKEN}${path}`;

  const response = await fetch(url, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  const data = (await response
    .json()
    .catch(() => null)) as TelegramApiResponse<TResult> | null;

  if (!response.ok || !data?.ok) {
    throw new Error(
      data && !data.ok
        ? data.description
        : response.statusText || 'Invalid response from Telegram API',
    );
  }

  return data.result;
}
