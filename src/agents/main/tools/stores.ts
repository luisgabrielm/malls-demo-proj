import shoppings from '@/data/shoppings.js';
import { searchStores } from '@/service/mockMallCompanyAPI/index.js';
import { tool } from 'ai';
import { z } from 'zod';

const inputSchema = z.object({
  store_name: z.string(),
  mall_name: z.enum(shoppings.map(s => s.name)),
});

export const searchStoresTool = tool({
  description:
    'Use this tool to search stores or restaurants at a shopping mall',
  inputSchema,
  execute,
});

async function execute({ store_name, mall_name }: z.infer<typeof inputSchema>) {
  console.log(`[searchStoresTool] ${store_name} ${mall_name}`);

  const shopping = shoppings.find(s => s.name === mall_name);
  if (!shopping)
    return 'Error searching for stores. Unknown mall provided in mall_name';

  const [error, result] = await searchStores(store_name, shopping.id);
  if (error || !result) return 'Unknown error searching for stores';

  if (result.length === 0) return 'No stores found';

  return result;
}
