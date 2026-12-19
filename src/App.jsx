import { useState } from "react";
import styles from "./App.module.css";
import Header from "./components/Header.jsx";
import Panel from "./components/Panel.jsx";
import StockFilter from "./components/StockFilter.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer.jsx";
import { initialProducts } from "./data/products.js";

const stockOptions = {
  all: {
    label: "Todos los Funkos",
    test: () => true,
  },
  available: {
    label: "Solo disponibles",
    test: (product) => product.inStock,
  },
  soldOut: {
    label: "Solo agotados",
    test: (product) => !product.inStock,
  },
};

const App = () => {
  const [products, setProducts] = useState(initialProducts);
  const [stock, setStock] = useState("all");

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

  const visibleProducts = products.filter(stockOptions[stock].test);

  return (
    <>
      <Header products={products} />
      <main className={styles.main}>
        <Panel title="Nuestros Funkos">
          <StockFilter
            options={stockOptions}
            value={stock}
            onChange={setStock}
          />
          <p className={styles.count} aria-live="polite">
            Mostrando {visibleProducts.length} de {products.length} Funkos
          </p>
          <ul className={styles.list}>
            {visibleProducts.map((product) => (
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
