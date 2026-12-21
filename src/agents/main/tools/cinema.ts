import shoppings from '@/data/shoppings.js';
import { listMovies } from '@/service/mockMallCompanyAPI/index.js';
import { tool } from 'ai';
import { z } from 'zod';

const inputSchema = z.object({
  mall_id: z.enum(shoppings.map(s => s.id)),
});

export const listMovieSessionsTool = tool({
  description:
    'Use this tool to list all movies and sessions at a shopping mall',
  inputSchema,
  execute,
});

async function execute({ mall_id }: z.infer<typeof inputSchema>) {
  console.log(`[listMovieSessionsTool] ${mall_id}`);

  const shopping = shoppings.find(s => s.id === mall_id);
  if (!shopping)
    return 'Error listing movie sessions. Unknown mall provided in mall_id';

  const [error, result] = await listMovies(shopping.id);
  if (error || !result) return 'Unknown error listing movie sessions';

  if (result.movies.length === 0)
    return 'No movies found at this shopping mall';

  return result;
}
