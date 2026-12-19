import { useState } from "react";
import styles from "./ProductCard.module.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);

const ProductCard = ({ product }) => {
  const [inCart, setInCart] = useState(false);

  const handleAdd = () => {
    setInCart(true);
  };

  const cardClass = product.inStock
    ? styles.card
    : `${styles.card} ${styles.cardSoldOut}`;
  const stockClass = product.inStock
    ? `${styles.stock} ${styles.available}`
    : `${styles.stock} ${styles.soldOut}`;

  return (
    <article
      className={cardClass}
      aria-labelledby={`product-${product.id}-name`}
    >
      <img className={styles.image} src={product.imagePath} alt="" />
      <h3 id={`product-${product.id}-name`}>{product.name}</h3>
      <p className={styles.series}>{product.series}</p>
      <p className={styles.description}>{product.description}</p>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <p className={stockClass}>{product.inStock ? "Disponible" : "Agotado"}</p>
      <p className={styles.status} aria-live="polite">
        {inCart ? "En tu carrito" : ""}
      </p>
      <button
        type="button"
        className={styles.button}
        onClick={handleAdd}
        disabled={!product.inStock || inCart}
      >
        Agregar al carrito
      </button>
    </article>
  );
};

export default ProductCard;
