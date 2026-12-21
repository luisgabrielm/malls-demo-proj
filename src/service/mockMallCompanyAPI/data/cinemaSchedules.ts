import type { CinemaSchedule } from '../types.js';

// Fictional daily schedules in Europe/London local time.
// Repeat these times for today and the next three days when generating sessions.
export default [
  {
    mallId: 'mall_01',
    movies: [
      {
        movieId: 'avengers-doomsday',
        sessions: [
          { time: '13:00', language: 'English', subtitles: null, format: '2D' },
          { time: '17:00', language: 'English', subtitles: null, format: '2D' },
          { time: '20:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'dune-part-three',
        sessions: [
          { time: '14:00', language: 'English', subtitles: null, format: '2D' },
          { time: '19:30', language: 'English', subtitles: null, format: 'IMAX' },
        ],
      },
      {
        movieId: 'toy-story-5',
        sessions: [
          { time: '10:30', language: 'English', subtitles: null, format: '2D' },
          { time: '13:00', language: 'English', subtitles: null, format: '2D' },
          { time: '15:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'focker-in-law',
        sessions: [
          { time: '16:00', language: 'English', subtitles: null, format: '2D' },
          { time: '18:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
    ],
  },
  {
    mallId: 'mall_02',
    movies: [
      {
        movieId: 'avengers-doomsday',
        sessions: [
          { time: '12:00', language: 'English', subtitles: null, format: '2D' },
          { time: '16:00', language: 'English', subtitles: null, format: 'IMAX' },
          { time: '20:00', language: 'English', subtitles: null, format: 'IMAX' },
        ],
      },
      {
        movieId: 'dune-part-three',
        sessions: [
          { time: '13:30', language: 'English', subtitles: null, format: '2D' },
          { time: '17:00', language: 'English', subtitles: null, format: '2D' },
          { time: '20:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'spider-man-brand-new-day',
        sessions: [
          { time: '11:00', language: 'English', subtitles: null, format: '2D' },
          { time: '14:30', language: 'English', subtitles: null, format: '2D' },
          { time: '18:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'the-odyssey',
        sessions: [
          { time: '15:00', language: 'English', subtitles: null, format: 'IMAX' },
          { time: '19:00', language: 'English', subtitles: null, format: 'IMAX' },
        ],
      },
      {
        movieId: 'toy-story-5',
        sessions: [
          { time: '10:00', language: 'English', subtitles: null, format: '3D' },
          { time: '12:30', language: 'English', subtitles: null, format: '3D' },
          { time: '15:00', language: 'English', subtitles: null, format: '3D' },
        ],
      },
    ],
  },
  {
    mallId: 'mall_03',
    movies: [
      {
        movieId: 'toy-story-5',
        sessions: [
          { time: '10:00', language: 'English', subtitles: null, format: '2D' },
          { time: '12:30', language: 'English', subtitles: null, format: '2D' },
          { time: '15:00', language: 'English', subtitles: null, format: '2D' },
          { time: '17:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'spider-man-brand-new-day',
        sessions: [
          { time: '13:00', language: 'English', subtitles: null, format: '2D' },
          { time: '16:30', language: 'English', subtitles: null, format: '2D' },
          { time: '20:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'ebenezer',
        sessions: [
          { time: '14:00', language: 'English', subtitles: null, format: '2D' },
          { time: '17:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
    ],
  },
  {
    mallId: 'mall_04',
    movies: [
      {
        movieId: 'the-odyssey',
        sessions: [
          { time: '12:00', language: 'English', subtitles: null, format: '2D' },
          { time: '16:00', language: 'English', subtitles: null, format: '2D' },
          { time: '20:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'dune-part-three',
        sessions: [
          { time: '14:00', language: 'English', subtitles: null, format: '2D' },
          { time: '17:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'ebenezer',
        sessions: [
          { time: '13:00', language: 'English', subtitles: null, format: '2D' },
          { time: '18:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'focker-in-law',
        sessions: [
          { time: '15:30', language: 'English', subtitles: null, format: '2D' },
          { time: '20:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
    ],
  },
  {
    mallId: 'mall_05',
    movies: [
      {
        movieId: 'avengers-doomsday',
        sessions: [
          { time: '12:30', language: 'English', subtitles: null, format: '2D' },
          { time: '16:30', language: 'English', subtitles: null, format: '2D' },
          { time: '20:30', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'spider-man-brand-new-day',
        sessions: [
          { time: '13:00', language: 'English', subtitles: null, format: '2D' },
          { time: '17:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'focker-in-law',
        sessions: [
          { time: '15:00', language: 'English', subtitles: null, format: '2D' },
          { time: '18:30', language: 'English', subtitles: null, format: '2D' },
          { time: '21:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
    ],
  },
  {
    mallId: 'mall_06',
    movies: [
      {
        movieId: 'dune-part-three',
        sessions: [
          { time: '13:00', language: 'English', subtitles: null, format: 'IMAX' },
          { time: '16:30', language: 'English', subtitles: null, format: 'IMAX' },
          { time: '20:00', language: 'English', subtitles: null, format: 'IMAX' },
        ],
      },
      {
        movieId: 'the-odyssey',
        sessions: [
          { time: '14:00', language: 'English', subtitles: null, format: 'IMAX' },
          { time: '18:00', language: 'English', subtitles: null, format: 'IMAX' },
        ],
      },
      {
        movieId: 'toy-story-5',
        sessions: [
          { time: '10:30', language: 'English', subtitles: null, format: '3D' },
          { time: '13:00', language: 'English', subtitles: null, format: '3D' },
          { time: '15:30', language: 'English', subtitles: null, format: '3D' },
        ],
      },
      {
        movieId: 'spider-man-brand-new-day',
        sessions: [
          { time: '12:00', language: 'English', subtitles: null, format: '2D' },
          { time: '15:30', language: 'English', subtitles: null, format: '2D' },
          { time: '19:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
      {
        movieId: 'avengers-doomsday',
        sessions: [
          { time: '16:00', language: 'English', subtitles: 'English', format: '2D' },
          { time: '20:00', language: 'English', subtitles: null, format: '2D' },
        ],
      },
    ],
  },
] satisfies CinemaSchedule[];

