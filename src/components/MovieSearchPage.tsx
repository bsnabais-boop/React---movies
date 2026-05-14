import Header from './Header';
import SearchBar from './SearchBar';
import MovieList from './MovieList';
import styles from './MovieSearchPage.module.css';

export default function MovieSearchPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Header />
        <SearchBar />
        <MovieList />
      </div>
    </div>
  );
}