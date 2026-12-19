import styles from "./App.module.css";
import Header from "./components/Header.jsx";
import Panel from "./components/Panel.jsx";
import ProductCard from "./components/ProductCard.jsx";
import { initialProducts } from "./data/products.js";

const App = () => {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <Panel title="Anime">
          <ul className={styles.list}>
            <li>
              <ProductCard product={initialProducts[0]} />
            </li>
            <li>
              <ProductCard product={initialProducts[1]} />
            </li>
          </ul>
        </Panel>
        <Panel title="Películas y series">
          <ul className={styles.list}>
            <li>
              <ProductCard product={initialProducts[2]} />
            </li>
            <li>
              <ProductCard product={initialProducts[3]} />
            </li>
          </ul>
        </Panel>
        <Panel title="Videojuegos">
          <ul className={styles.list}>
            <li>
              <ProductCard product={initialProducts[4]} />
            </li>
            <li>
              <ProductCard product={initialProducts[5]} />
            </li>
          </ul>
        </Panel>
      </main>
    </>
  );
};

export default App;
