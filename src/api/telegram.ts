import { handleNewMessageWebhook } from '@/domains/conversation/index.js';
import { parseTelegramEvent } from '@/service/telegram/inbound/index.js';
import { Hono } from 'hono';
const app = new Hono();

app.post('/webhooks', async c => {
  console.log('POST /endpoints/telegram/webhooks');
  const body = await c.req.json();

  const parsedBody = parseTelegramEvent(body);

  // For this demo, I'm being very selective about the webhook events the app handles.
  // In a real project, this could cover a broader range of events.
  if (
    parsedBody.type !== 'unknown' &&
    parsedBody.data.message.chat.type === 'private'
  ) {
    handleNewMessageWebhook(parsedBody);
  }

  return c.text('ok');
});

export default app;
