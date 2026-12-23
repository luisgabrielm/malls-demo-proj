import { z } from 'zod';

const messageSchema = z.looseObject({
  message_id: z.number().int(),
  date: z.number().int(),
  chat: z.looseObject({
    id: z.number().int(),
    type: z.enum(['private', 'group', 'supergroup', 'channel']),
    first_name: z.string().optional(),
    last_name: z.string().optional(),
  }),
});

const textMessagePayloadSchema = z.looseObject({
  update_id: z.number().int(),
  message: messageSchema.extend({
    text: z.string().min(1),
  }),
});

const voiceMessagePayloadSchema = z.looseObject({
  update_id: z.number().int(),
  message: messageSchema.extend({
    voice: z.looseObject({
      file_id: z.string().min(1),
      file_unique_id: z.string().min(1),
      duration: z.number().int().nonnegative(),
    }),
  }),
});

export type ParsedTelegramEvent =
  | {
      event: 'new_message';
      type: 'text';
      data: z.infer<typeof textMessagePayloadSchema>;
    }
  | {
      event: 'new_message';
      type: 'voice';
      data: z.infer<typeof voiceMessagePayloadSchema>;
    }
  | { event: 'unknown'; type: 'unknown'; data: unknown };

export function parseTelegramEvent(input: unknown): ParsedTelegramEvent {
  const text = textMessagePayloadSchema.safeParse(input);
  if (text.success) {
    return { event: 'new_message', type: 'text', data: text.data };
  }

  const voice = voiceMessagePayloadSchema.safeParse(input);
  if (voice.success) {
    return { event: 'new_message', type: 'voice', data: voice.data };
  }

  return { event: 'unknown', type: 'unknown', data: input };
}
