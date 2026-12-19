import styles from "./Header.module.css";

const Header = () => (
  <header className={styles.header}>
    <span className={styles.icon} aria-hidden="true">
      🛍️
    </span>
    <h1>Vitrina Pop</h1>
    <p className={styles.subtitle}>Figuras Funko Pop para coleccionar</p>
  </header>
);

export default Header;
