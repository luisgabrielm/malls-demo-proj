import { chatSessions, contacts, db } from '@/service/db/index.js';

export async function getOrCreateContact({
  telegramId,
  displayName,
}: {
  telegramId: string;
  displayName?: string;
}) {
  try {
    const existingContact = await db.query.contacts.findFirst({
      where: { telegramId },
    });

    if (existingContact) return [null, existingContact] as const;

    const newContactValues: typeof contacts.$inferInsert = {
      telegramId,
    };

    if (displayName) newContactValues.name = displayName;

    const newUser = await db
      .insert(contacts)
      .values(newContactValues)
      .returning();

    return [null, newUser[0]] as const;
  } catch (error) {
    return [error] as const;
  }
}

export async function getOrCreateActiveChatSession({
  contactId,
}: {
  contactId: number;
}) {
  try {
    const existingSession = await db.query.chatSessions.findFirst({
      where: { contactId, status: 'active' },
    });

    if (existingSession) return [null, existingSession] as const;

    const newSessionValues: typeof chatSessions.$inferInsert = {
      contactId,
      status: 'active',
      context: { messages: [] },
    };

    const newSession = await db
      .insert(chatSessions)
      .values(newSessionValues)
      .returning();

    return [null, newSession[0]] as const;
  } catch (error) {
    return [error] as const;
  }
}
