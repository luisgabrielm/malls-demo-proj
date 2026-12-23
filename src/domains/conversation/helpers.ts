import { chatSessions, contacts, db } from '@/service/db/index.js';
import type { ChatSessionContext } from '@/service/db/schema.js';
import { eq } from 'drizzle-orm';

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

    if (existingContact) {
      if (!existingContact.name && displayName) {
        const [updatedContact] = await db
          .update(contacts)
          .set({ name: displayName })
          .where(eq(contacts.id, existingContact.id))
          .returning();

        return [null, updatedContact] as const;
      }

      return [null, existingContact] as const;
    }

    const newContactValues: typeof contacts.$inferInsert = {
      telegramId,
    };

    if (displayName) newContactValues.name = displayName;

    const newContact = await db
      .insert(contacts)
      .values(newContactValues)
      .returning();

    return [null, newContact[0]] as const;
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

export async function updateChatSessionContext({
  chatSessionId,
  newContext,
}: {
  chatSessionId: number;
  newContext: ChatSessionContext;
}) {
  try {
    await db
      .update(chatSessions)
      .set({ context: newContext })
      .where(eq(chatSessions.id, chatSessionId));

    return [null] as const;
  } catch (error) {
    return [error] as const;
  }
}

export async function closeChatSession(chatSessionId: number) {
  try {
    await db
      .update(chatSessions)
      .set({ status: 'closed' })
      .where(eq(chatSessions.id, chatSessionId));

    return [null] as const;
  } catch (error) {
    return [error] as const;
  }
}
