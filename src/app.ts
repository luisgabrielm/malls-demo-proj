import telegramRouter from '@/api/telegram.js';
import { Hono } from 'hono';

const app = new Hono();

app.route('/endpoints/telegram', telegramRouter);
app.get('/', c => {
  return c.text('Hello Hono!');
});

export default app;
