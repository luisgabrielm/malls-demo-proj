import { tool } from 'ai';
import { z } from 'zod';

export const getCurrentDateTimeTool = tool({
  description: 'Get the current date and time in Europe/London',
  inputSchema: z.object({}),
  execute: async () => ({
    timezone: 'Europe/London',
    currentDateTime: new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      dateStyle: 'full',
      timeStyle: 'long',
    }).format(new Date()),
  }),
});
