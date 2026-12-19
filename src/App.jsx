import styles from "./App.module.css";
import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import { initialProducts } from "./data/products.js";

const App = () => {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <ul className={styles.list}>
          <li>
            <ProductCard product={initialProducts[0]} />
          </li>
          <li>
            <ProductCard product={initialProducts[1]} />
          </li>
          <li>
            <ProductCard product={initialProducts[2]} />
          </li>
          <li>
            <ProductCard product={initialProducts[3]} />
          </li>
          <li>
            <ProductCard product={initialProducts[4]} />
          </li>
          <li>
            <ProductCard product={initialProducts[5]} />
          </li>
        </ul>
      </main>
    </>
  );
};

export default App;
