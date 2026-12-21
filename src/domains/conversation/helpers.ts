import { contacts, db } from '@/service/db/index.js';

async function getOrCreateNewContact({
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

    return [null, newUser] as const;
  } catch (error) {
    return [error] as const;
  }
}
