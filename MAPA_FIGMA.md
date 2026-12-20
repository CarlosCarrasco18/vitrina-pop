# Mapa del diseño: de Figma a React

Equipo: **G1U2** · Emprendimiento: **Vitrina Pop** (tienda de figuras Funko Pop) · Figma: [Vitrina Pop](https://www.figma.com/design/e4KNkxqNwLQx0vKvsQ07hH/Vitrina-Pop?node-id=0-1&p=f)

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `Inicio - Desktop` | `App` | Un catálogo de 6 Funkos que puede filtrar por categoría y por disponibilidad, con precio, serie y estado (disponible o agotado). Agrega Funkos a su carrito, ve el total, puede quitarlos o vaciarlo y guardar el carrito en el navegador. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| ◇ `ProductCard` (variantes Disponible · En carrito · Agotado) | `ProductCard` | `product: object`, `onAdd: function` | No | Sí (6 instancias) | Carrasco Carlos · `main` (commit 1) y `taller/cart` (#4) |
| `CategoryFilter` (con `Select`) | `CategoryFilter` | `categories: array`, `value: string`, `onChange: function` | No | No | Arana Estefanía · `taller/category-filter` (#6) |
| `StockFilter` (◇ `Filtro/Pill` × 3) | `StockFilter` | `options: object`, `value: string`, `onChange: function` | No | No (sus 3 botones salen de un `map`) | Villacreces Mateo · `taller/stock-filter` (#5) |
| `Header` | `Header` | `products: array` | No | No | Villacreces Mateo · `taller/header` (#1) y `taller/stock-filter` (#5) |
| `Cart` (◇ `Carrito/Ítem`, ◇ `Botón` Contorno) | `Cart` | `products: array`, `onRemove: function`, `onEmpty: function` | No | No | Carrasco Carlos · `taller/cart` (#4) |
| `Panel · Nuestros Funkos` / `Panel · Tu carrito` (◇ `Panel/Título`) | `Panel` | `title: string` | Sí | Sí (2 usos) | Arana Estefanía · `taller/panel` (#2) y `taller/category-filter` (#6) |
| `SaveCart` (◇ `Botón` Pop) | `SaveCart` | `onSave: function` | No | No | Aguilar Byron · `taller/save-cart` (#7) |
| `Footer` (◇ `Chip/Integrante` × 4) | `Footer` | `members: array` | No | No | Aguilar Byron · `taller/footer` (#3) y `taller/save-cart` (#7) |

> Algunos componentes de Figma no son componentes de React aparte, porque en el código son un elemento dentro de otro: `Badge/Stock` y `Funko/Imagen` están dentro de `ProductCard`; `Carrito/Ítem` es el `<li>` del `map` de `Cart`; `Filtro/Pill` es el `<button>` de `StockFilter`; `Botón` es la etiqueta `<button>` con la clase de cada módulo.

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | Figuras Funko Pop para coleccionar. Los productos y las categorías están en `src/data/products.js` (`initialProducts`, `categories`) y los integrantes en `src/data/team.js` (`members`). |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `product.id` en la lista de Funkos y en el carrito. En las categorías, los filtros y los integrantes, el propio texto (es único): `category`, la clave del objeto (`all`, `available`, `soldOut`) y `member`. |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | El botón **«Agregar al carrito»** de cada `ProductCard`. |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | El producto pasa a `inCart: true`. En la tarjeta el botón se deshabilita y aparece «En tu carrito»; el Funko aparece en `Cart` con su precio, el total se recalcula y el `Header` cambia a «Tu carrito: N Funkos». El dueño es `App`, en el estado `products` (`useState`). |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onAdd` sube desde `ProductCard` hasta `App` (`handleAdd`). El resultado lo muestran `Cart` y `Header`. Desde `Cart` también suben `onRemove` y `onEmpty`, y desde `SaveCart`, `onSave`. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | **Agotado** (`inStock: false`): badge rojo «Agotado», imagen gris y semitransparente, sin botón. **En carrito** (`inCart: true`): botón deshabilitado y «En tu carrito». **Carrito vacío**: «Tu carrito está vacío.» **Sin resultados**: «No hay Funkos con estos filtros.» **Contador**: «1 Funko» o «N Funkos». **Guardado**: «Carrito guardado en este navegador.» y «Guardado hace N s.» |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | Hay dos filtros combinados. La categoría se elige con un `<select>` con `<label htmlFor>` (id con `useId`). La disponibilidad se elige con 3 `<button>` con `aria-pressed` dentro de un `<fieldset>` con `<legend>`. `visibleProducts` se calcula en cada render con `filter` (no se guarda en el estado) y se muestra «Mostrando X de Y Funkos». |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | 1) `Header`: `useEffect` que cambia `document.title` a «En tu carrito: N · Vitrina Pop», con dependencias `[cartCount]` y sin limpieza (no deja nada abierto). 2) `SaveCart`: `useEffect` con `setInterval` que cuenta los segundos desde que se guardó, con dependencias `[hasSaved]`; su limpieza es `clearInterval(intervalId)`. Leer `localStorage` no es un efecto: se hace en el inicializador de `useState`, y guardar se hace en el evento `handleSave`. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | **Colores:** `--accent` #6d28d9 (morado), `--accent-hover` #5b21b6, `--pop` #ffd23f (amarillo), `--on-pop` #3b2f00, `--bg` #f6f4ff, `--card-bg` #ffffff, `--border` #e4defa, `--accent-bg` #ede9fe, `--text` #3d3656, `--text-h` #1b1433, `--muted` #6a6386, `--success` #166534 sobre `--success-bg` #dcfce7, `--danger` #b91c1c sobre `--danger-bg` #fee2e2. **Tipografías:** `--display` Fredoka (títulos y precios) y `--sans` system-ui (texto). **Tamaños:** `--fs-small` 14 px, `--fs-body` hasta 18 px, `--fs-h3` hasta 20,8 px, `--fs-h2` hasta 32 px, `--fs-h1` hasta 56 px, `--fs-price` hasta 24 px. **Espaciados:** `--space-xs` 4, `--space-s` 8, `--space-m` 16, `--space-l` 24, `--space-xl` 40, `--space-2xl` 64 px. **Radios:** `--radius` 18 px, `--radius-pill` 999 px. **Sombras:** `--shadow` (tarjetas) y `--shadow-pop` (botones). En Figma son las variables `color/*`, `space/*` y `radius/*`, los estilos de texto y los estilos `Sombra/Tarjeta` y `Sombra/Pop`. |
| Qué Auto layout pasa a `flex` y cuál a `grid` | **`grid`:** `Main` → `.main` (2 columnas: `minmax(0,1fr) minmax(16rem,22rem)`) y `Lista de Funkos` → `.list` (`repeat(auto-fill, minmax(15rem,1fr))`, 2 columnas en escritorio). **`flex`:** `Header` (columna centrada), `Toolbar` (fila con *wrap*), `CategoryFilter`, `StockFilter` (fila con *wrap*), `ProductCard` (columna centrada; el botón baja con `margin-top: auto`), `Cart` (columna), `Carrito/Ítem` (fila), `Panel/Título` (fila con la barra `::before`), `Footer` (columna) e `Integrantes` (fila con *wrap*). |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | `App.module.css` → `.main`, `.toolbar`, `.count`, `.list`, `.empty` · `Header.module.css` → `.header`, `.icon`, `.subtitle`, `.cart` · `Panel.module.css` → `.panel`, `.title` · `CategoryFilter.module.css` → `.filter`, `.label`, `.select` · `StockFilter.module.css` → `.filter`, `.legend`, `.button` (activo con `[aria-pressed="true"]`) · `ProductCard.module.css` → `.card`, `.cardSoldOut`, `.image`, `.series`, `.description`, `.price`, `.stock`, `.available`, `.soldOut`, `.status`, `.button` · `Cart.module.css` → `.cart`, `.empty`, `.list`, `.item`, `.name`, `.price`, `.remove`, `.total`, `.emptyButton` · `SaveCart.module.css` → `.save`, `.button`, `.message`, `.time` · `Footer.module.css` → `.footer`, `.label`, `.members` |
| Contraste del texto principal (DevTools) | Texto principal `--text` sobre `--bg`: **10,4 : 1**. Títulos `--text-h` sobre `--card-bg`: **17,6 : 1**. Texto secundario `--muted` sobre blanco: **5,6 : 1**. Botón blanco sobre `--accent`: **7,1 : 1**. `--on-pop` sobre `--pop`: **9,1 : 1**. Todos pasan el nivel AA (4,5 : 1). *(Comprobar en DevTools → inspeccionar el texto → «Contrast».)* |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | Todos | `ProductCard`, `Header`, `Panel` y `Footer` ya tenían nombres del negocio en PascalCase | Sin cambios; los componentes nuevos siguen la misma regla: `Cart`, `StockFilter`, `CategoryFilter` y `SaveCart` ([#4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4), [#5](https://github.com/CarlosCarrasco18/vitrina-pop/pull/5), [#6](https://github.com/CarlosCarrasco18/vitrina-pop/pull/6), [#7](https://github.com/CarlosCarrasco18/vitrina-pop/pull/7)) |
| 2 | Props: el nombre del dato o un objeto | `Header` (Villacreces Mateo) | `const Header = () => (` (no recibía datos) | `const Header = ({ products }) => {`: la prop lleva el nombre del dato y el número del carrito se calcula con ella ([#5](https://github.com/CarlosCarrasco18/vitrina-pop/pull/5)) |
| 3 | Pureza: los datos llegan por props | `Footer` (Aguilar Byron) | `const Footer = () => {` con el texto escrito dentro del componente | `const Footer = ({ members }) => {`: los nombres llegan por props desde `App`, que los toma de `src/data/team.js` ([#7](https://github.com/CarlosCarrasco18/vitrina-pop/pull/7)) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `App` y `ProductCard` (Carrasco Carlos) | `<li>` `<ProductCard product={initialProducts[0]} />` `</li>`, escrito a mano seis veces (del `[0]` al `[5]`) | `visibleProducts.map((product) => (` `<li key={product.id}>` …; `Panel` ya usaba `children` desde [#2](https://github.com/CarlosCarrasco18/vitrina-pop/pull/2) ([#4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4)) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `Footer` (Aguilar Byron) | `<footer className={styles.footer}>` con un solo `<p>` | `<footer>` con «Hecho por:» y la lista del equipo en `<ul>`, con un `<li key={member}>` por integrante ([#7](https://github.com/CarlosCarrasco18/vitrina-pop/pull/7)) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `Panel` (Arana Estefanía) | `<section className={styles.panel}>` (sin nombre accesible: rol *generic*) | `const titleId = useId();`, `<section className={styles.panel} aria-labelledby={titleId}>` y `<h2 id={titleId}>`: ahora es la región «Nuestros Funkos» ([#6](https://github.com/CarlosCarrasco18/vitrina-pop/pull/6)) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `ProductCard` → `App` (Carrasco Carlos) y `Header` (Villacreces Mateo) | `const [inCart, setInCart] = useState(false);` dentro de cada `ProductCard` | `products` vive en `App` y se reemplaza con `map` y `{ ...product, inCart: true }` ([#4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4)); `cartCount` se calcula con `filter` y el título usa `useEffect` con `[cartCount]` ([#5](https://github.com/CarlosCarrasco18/vitrina-pop/pull/5)) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `ProductCard` y `Cart` (Carrasco Carlos) | `const formatPrice = (price) =>` definido dentro de `ProductCard.jsx` | `src/utils/formatPrice.js` con `export const formatPrice`, que usan `ProductCard` y `Cart` ([#4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4)) |
