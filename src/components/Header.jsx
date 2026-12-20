import { useEffect } from "react";
import styles from "./Header.module.css";

const Header = ({ products }) => {
  const cartCount = products.filter((product) => product.inCart).length;

  useEffect(() => {
    document.title = `En tu carrito: ${cartCount} · Vitrina Pop`;
  }, [cartCount]);

  return (
    <header className={styles.header}>
      <span className={styles.icon} aria-hidden="true">
        🛍️
      </span>
      <h1>Vitrina Pop</h1>
      <p className={styles.subtitle}>Figuras Funko Pop para coleccionar</p>
      <p className={styles.cart} aria-live="polite">
        Tu carrito: {cartCount} {cartCount === 1 ? "Funko" : "Funkos"}
      </p>
    </header>
  );
};

export default Header;
