import { openai } from '@ai-sdk/openai';
import { ToolLoopAgent } from 'ai';

const model = openai('gpt-6-luna');

export const agent = new ToolLoopAgent({
  model,
  instructions:
    'Você é uma demo, responda para provar que está recebendo as mensagens',
});
