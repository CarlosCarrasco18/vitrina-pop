import styles from "./Cart.module.css";
import { formatPrice } from "../utils/formatPrice.js";
import { sumPrices } from "../utils/stats.js";

const Cart = ({ products, onRemove, onEmpty }) => {
  const cartProducts = products.filter((product) => product.inCart);

  if (cartProducts.length === 0) {
    return <p className={styles.empty}>Tu carrito está vacío.</p>;
  }

  return (
    <div className={styles.cart}>
      <ul className={styles.list}>
        {cartProducts.map((product) => (
          <li key={product.id} className={styles.item}>
            <span className={styles.name}>{product.name}</span>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            <button
              type="button"
              className={styles.remove}
              aria-label={`Quitar ${product.name} del carrito`}
              onClick={() => onRemove(product.id)}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.total}>
        Total: <strong>{formatPrice(sumPrices(cartProducts))}</strong>
      </p>
      <button type="button" className={styles.emptyButton} onClick={onEmpty}>
        Vaciar carrito
      </button>
    </div>
  );
};

export default Cart;
