import { Telegram } from '@/service/telegram/index.js';
import { Hono } from 'hono';

const telegram = new Telegram();
const app = new Hono();

app.post('/webhooks', async c => {
  console.log('POST /endpoints/telegram/webhooks');

  const test = await telegram.test();
  console.log({ test });

  await telegram.sendMessages(
    {
      content: { type: 'text', text: 'Teste!' },
    },
    { chatId: 8863391861 },
  );

  const body = await c.req.json();

  console.log(body);

  return c.text('ok');
});

export default app;
