import type { ToolSet } from 'ai';

import { searchStoresTool } from './stores.js';
import { listMovieSessionsTool } from './cinema.js';

const toolset: ToolSet = {
  searchStoresTool,
  listMovieSessionsTool,
};

export default toolset;
