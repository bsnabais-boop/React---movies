import styles from './SearchBar.module.css';

export default function SearchBar() {
  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        type="text"
        placeholder="Search movies..."
        value={"search"}
        onChange={(e) => console.log(e.target.value)}
      />
      <button className={styles.button} onClick={() => console.log('Search clicked')}>
        Search
      </button>
    </div>
  );
}