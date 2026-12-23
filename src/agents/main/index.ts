import { openai } from '@ai-sdk/openai';
import { ToolLoopAgent } from 'ai';
import { z } from 'zod';
import prompt from './prompt.js';
import tools from './tools/index.js';

const model = openai('gpt-6-luna');

const callOptionsSchema = z.object({
  contact: z.object({
    displayName: z.string().nullable(),
  }),
});
export type CallOptions = z.infer<typeof callOptionsSchema>;

export const agent = new ToolLoopAgent({
  model,
  tools,
  callOptionsSchema,
  prepareCall: ({ options, ...settings }) => ({
    ...settings,
    instructions: prompt({ name: options.contact?.displayName }),
  }),
});
