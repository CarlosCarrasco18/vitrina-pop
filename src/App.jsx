import { useState } from "react";
import styles from "./App.module.css";
import Header from "./components/Header.jsx";
import Panel from "./components/Panel.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import StockFilter from "./components/StockFilter.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import SaveCart from "./components/SaveCart.jsx";
import Footer from "./components/Footer.jsx";
import { categories, initialProducts } from "./data/products.js";
import { members } from "./data/team.js";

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
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("vitrina-pop-carrito");

    if (savedProducts != null) {
      return JSON.parse(savedProducts);
    }

    return initialProducts;
  });

  const [category, setCategory] = useState("Todas");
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

  const handleSave = () => {
    localStorage.setItem("vitrina-pop-carrito", JSON.stringify(products));
  };

  const visibleProducts = products.filter(
    (product) =>
      stockOptions[stock].test(product) &&
      (category === "Todas" || product.category === category),
  );

  return (
    <>
      <Header products={products} />

      <main className={styles.main}>
        <Panel title="Nuestros Funkos">
          <div className={styles.toolbar}>
            <CategoryFilter
              categories={categories}
              value={category}
              onChange={setCategory}
            />

            <StockFilter
              options={stockOptions}
              value={stock}
              onChange={setStock}
            />
          </div>

          <p className={styles.count} aria-live="polite">
            Mostrando {visibleProducts.length} de {products.length} Funkos
          </p>

          {visibleProducts.length === 0 ? (
            <p className={styles.empty}>No hay Funkos con estos filtros.</p>
          ) : (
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
          )}
        </Panel>

        <Panel title="Tu carrito">
          <Cart
            products={products}
            onRemove={handleRemove}
            onEmpty={handleEmpty}
          />

          <SaveCart onSave={handleSave} />
        </Panel>
      </main>

      <Footer members={members} />
    </>
  );
};

export default App;
