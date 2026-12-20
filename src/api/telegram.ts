import { handleNewMessageWebhook } from '@/domains/conversation/index.js';
import { parseTelegramEvent } from '@/service/telegram/inbound/index.js';
import { Hono } from 'hono';
const app = new Hono();

app.post('/webhooks', async c => {
  console.log('POST /endpoints/telegram/webhooks');
  const body = await c.req.json();

  const parsedBody = parseTelegramEvent(body);

  if (parsedBody.type !== 'unknown') handleNewMessageWebhook(parsedBody);

  return c.text('ok');
});

export default app;
