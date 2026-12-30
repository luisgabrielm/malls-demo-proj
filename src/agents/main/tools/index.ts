import type { ToolSet } from 'ai';

import { searchStoresTool } from './stores.js';
import { listMovieSessionsTool } from './cinema.js';
import { getCurrentDateTimeTool } from './dateTime.js';

const toolset: ToolSet = {
  searchStoresTool,
  listMovieSessionsTool,
  getCurrentDateTimeTool,
};

export default toolset;
