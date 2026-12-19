import styles from "./ProductCard.module.css";
import { formatPrice } from "../utils/formatPrice.js";

const ProductCard = ({ product, onAdd }) => {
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
      <p className={stockClass}>
        {product.inStock ? "Disponible" : <strong>Agotado</strong>}
      </p>
      <p className={styles.status} aria-live="polite">
        {product.inCart ? "En tu carrito" : ""}
      </p>
      {product.inStock && (
        <button
          type="button"
          className={styles.button}
          onClick={onAdd}
          disabled={product.inCart}
          aria-describedby={`product-${product.id}-name`}
        >
          Agregar al carrito
        </button>
      )}
    </article>
  );
};

export default ProductCard;
