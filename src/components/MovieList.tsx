import MovieCard from './MovieCard';
import FavoritesCount from './FavoritesCount';

export default function MovieList() {

  function handleToggleFavorite(id: number) {
    // TODO
  }

  return (
    <div className="mb-4">
      <h2 className="h6 text-uppercase text-secondary mb-2 text-start">Results</h2>
      <ul className="list-group">
          <MovieCard
            key={1}
          />
      </ul>
      <FavoritesCount />
    </div>
  );
}