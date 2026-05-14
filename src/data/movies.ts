export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  isFavorite: boolean;
}

export const ALL_MOVIES: Movie[] = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi', year: 2010, isFavorite: false },
  { id: 2, title: 'Interstellar', genre: 'Sci-Fi', year: 2014, isFavorite: false },
  { id: 3, title: 'The Dark Knight', genre: 'Action', year: 2008, isFavorite: false },
  { id: 4, title: 'The Matrix', genre: 'Sci-Fi', year: 1999, isFavorite: false },
  { id: 5, title: 'Pulp Fiction', genre: 'Crime', year: 1994, isFavorite: false },
  { id: 6, title: 'The Godfather', genre: 'Crime', year: 1972, isFavorite: false },
];
