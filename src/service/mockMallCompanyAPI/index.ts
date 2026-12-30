import Fuse from 'fuse.js';
import shoppings from '../../data/shoppings.js';
import cinemaSchedules from './data/cinemaSchedules.js';
import movies from './data/movies.js';
import stores from './data/stores.js';

const cinemaTimezone = 'Europe/London';

export async function searchStores(searchTerm: string, shoppingId: string) {
  try {
    const candidates = stores.filter(store => store.mallId === shoppingId);

    const fuse = new Fuse(candidates, {
      keys: [
        { name: 'name', weight: 0.5 },
        { name: 'categories', weight: 0.2 },
        { name: 'keywords', weight: 0.2 },
        { name: 'description', weight: 0.1 },
      ],
      threshold: 0.3,
      ignoreLocation: true,
      ignoreDiacritics: true,
    });

    const matches = fuse.search(searchTerm);

    return [null, matches] as const;
  } catch (error) {
    return [error] as const;
  }
}

export async function listMovies(mallId: string) {
  try {
    if (!shoppings.some(shopping => shopping.id === mallId)) {
      throw new Error(`Unknown mall: ${mallId}`);
    }

    const schedule = cinemaSchedules.find(
      schedule => schedule.mallId === mallId,
    );
    const dates = getCinemaDates();

    const listings = (schedule?.movies ?? []).map(listing => {
      const movie = movies.find(movie => movie.id === listing.movieId);
      if (!movie) {
        throw new Error(`Unknown movie in cinema schedule: ${listing.movieId}`);
      }

      const dailySessions = [...listing.sessions].sort((a, b) =>
        a.time.localeCompare(b.time),
      );

      return {
        ...movie,
        sessions: dates.flatMap(date =>
          dailySessions.map(session => ({ date, ...session })),
        ),
      };
    });

    return [
      null,
      { mallId, timezone: cinemaTimezone, movies: listings },
    ] as const;
  } catch (error) {
    return [error] as const;
  }
}

function getCinemaDates(now = new Date()): string[] {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: cinemaTimezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const year = parts.find(part => part.type === 'year')!.value;
  const month = parts.find(part => part.type === 'month')!.value;
  const day = parts.find(part => part.type === 'day')!.value;

  // UTC is used only for calendar arithmetic, not for session start times.
  const today = new Date(`${year}-${month}-${day}T00:00:00Z`);

  return Array.from({ length: 4 }, (_, offset) => {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  });
}
