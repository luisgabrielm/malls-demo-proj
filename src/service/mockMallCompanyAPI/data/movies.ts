import type { Movie } from '../types.js';

// Shared demo catalogue, researched on 2026-12-21.
// The original four films had UK screenings listed on that date:
// https://gofilm.uk/cinemas/216-odeon-london-tottenham-court-road
// Mall assignments and generated sessions will be fictional.
// Additional films include earlier releases; this is not a live cinema feed.
export default [
  {
    id: 'avengers-doomsday',
    title: 'Avengers: Doomsday',
    synopsis:
      'Heroes across multiple universes confront a danger that threatens their worlds.',
    genres: ['science fiction', 'action', 'adventure'],
    durationMinutes: 165,
    ageRating: '12A',
  },
  {
    id: 'dune-part-three',
    title: 'Dune: Part Three',
    synopsis:
      'Emperor Paul Atreides faces conspiracies and the consequences of his rule.',
    genres: ['science fiction', 'adventure'],
    durationMinutes: 140,
    ageRating: '12A',
  },
  {
    id: 'ebenezer',
    title: 'Ebenezer',
    synopsis:
      'Ghostly Christmas visitors challenge a miser to reconsider his life and change his future.',
    genres: ['fantasy', 'comedy'],
    durationMinutes: 115,
    ageRating: '12A',
  },
  {
    id: 'focker-in-law',
    title: 'Focker-In-Law',
    synopsis:
      'Henry Focker’s marriage plans spark a new round of family disagreements.',
    genres: ['comedy', 'romance'],
    durationMinutes: 105,
    ageRating: '12A',
  },
  {
    id: 'toy-story-5',
    title: 'Toy Story 5',
    synopsis:
      'Woody, Buzz and Jessie face competition from technology as Bonnie becomes attached to a new tablet.',
    genres: ['animation', 'adventure', 'comedy', 'family'],
    durationMinutes: 102,
    ageRating: 'PG',
  },
  {
    id: 'the-odyssey',
    title: 'The Odyssey',
    synopsis:
      'After the Trojan War, Odysseus struggles to return to Ithaca while his family faces threats at home.',
    genres: ['action', 'adventure', 'fantasy', 'drama'],
    durationMinutes: 173,
    ageRating: '15',
  },
  {
    id: 'spider-man-brand-new-day',
    title: 'Spider-Man: Brand New Day',
    synopsis:
      'Peter Parker faces a mysterious threat while trying to rebuild connections with the people he cares about.',
    genres: ['action', 'adventure', 'fantasy'],
    durationMinutes: 145,
    ageRating: '12A',
  },
] satisfies Movie[];
