import styles from './MovieCard.module.css';

export default function MovieCard() {
  return (
    <li className={styles.item}>
      <div>
        <div className={styles.title}>title</div>
        <small className={styles.meta}>genre · year</small>
      </div>
      <button
        className={`${styles.favoriteBtn} `} /* ${isFavorite ? styles.favoriteBtnActive : styles.favoriteBtnInactive} */
        onClick={() => console.log('Favorite clicked')}
      >
        {'♡'} Favorite  /* '♥' */
      </button>
    </li>
  );
}