import Fuse from 'fuse.js';
import stores from './data/stores.js';

export async function searchStores(searchTerm: string, shoppingId: string) {
  const candidates = stores.filter(store => store.mallId === shoppingId);

  const fuse = new Fuse(candidates, {
    keys: [
      { name: 'name', weight: 0.6 },
      { name: 'description', weight: 0.4 },
    ],
    threshold: 0.3,
    ignoreLocation: true,
    ignoreDiacritics: true,
  });

  const matches = fuse.search(searchTerm);

  return matches;
}
