import { useState } from "react";
import styles from "./App.module.css";
import Header from "./components/Header.jsx";
import Panel from "./components/Panel.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer.jsx";
import { initialProducts } from "./data/products.js";

const App = () => {
  const [products, setProducts] = useState(initialProducts);

  const handleAdd = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, inCart: true } : product,
      ),
    );
  };

  const handleRemove = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, inCart: false } : product,
      ),
    );
  };

  const handleEmpty = () => {
    setProducts(products.map((product) => ({ ...product, inCart: false })));
  };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <Panel title="Nuestros Funkos">
          <ul className={styles.list}>
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard
                  product={product}
                  onAdd={() => handleAdd(product.id)}
                />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Tu carrito">
          <Cart
            products={products}
            onRemove={handleRemove}
            onEmpty={handleEmpty}
          />
        </Panel>
      </main>
      <Footer />
    </>
  );
};

export default App;
