export type Store = {
  id: string;
  mallId: string;
  name: string;
  kind: 'store' | 'restaurant';
  categories: string[];
  description: string;
  keywords: string[];
  location: string;
};

export type Movie = {
  id: string;
  title: string;
  synopsis: string;
  genres: string[];
  durationMinutes: number;
  ageRating: string;
};

export type CinemaSession = {
  time: string;
  language: string;
  subtitles: string | null;
  format: '2D' | '3D' | 'IMAX';
};

export type CinemaSchedule = {
  mallId: string;
  movies: {
    movieId: string;
    sessions: CinemaSession[];
  }[];
};
