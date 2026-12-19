# Vitrina Pop · Tienda de figuras Funko Pop

Taller colaborativo de Programación Integrativa de Componentes Web (Unidad 2: React). Es la pantalla principal de la tienda: el catálogo de Funkos, los filtros, el carrito y la opción de guardarlo. No hay backend ni pagos: los datos están en `src/data/` y las acciones solo cambian el state.

## Cómo ejecutarlo

Necesitas Node 22 LTS.

```bash
npm install
npm run dev
```

Después abre http://localhost:5173/ en el navegador.

Para revisar el proyecto:

```bash
npm run lint
npm run build
```

## Reparto

| Commit | Integrante | Componente | Lo que usa |
|---|---|---|---|
| 1 | Integrante 1 | Base del proyecto y `ProductCard` | props, eventos y `useState` local |
| 2 | Integrante 2 | `Header` | JSX y `aria-hidden` |
| 3 | Integrante 3 | `Panel` | `title` y `children` |
| 4 | Integrante 4 | `Footer` | valores interpolados en JSX |
| 5 | Integrante 1 | `Cart` y mejora de `ProductCard` | state en `App`, `map` con `key`, `if` y `&&` |
| 6 | Integrante 2 | `StockFilter` y mejora de `Header` | `filter`, `aria-pressed` y `useEffect` |
| 7 | Integrante 3 | `CategoryFilter` y mejora de `Panel` | `select` controlado y `useId` con `htmlFor` |
| 8 | Integrante 4 | `SaveCart` y mejora de `Footer` | `localStorage`, inicializador de `useState` y limpieza de un efecto |

Los commits 1 a 4 usan solo lo que el libro «React sin magia» explica hasta «Agregar state con el hook useState» (pág. 134). Los commits 5 a 8 usan el libro completo y lo visto en la prueba de votación.

## Imágenes

Las imágenes de `public/images/` son de ejemplo. Para cambiarlas, reemplaza cada archivo por otro con el mismo nombre y la misma extensión: `goku.png`, `naruto.png`, `eleven.png`, `harry-potter.png`, `pikachu.png` y `mario.png`.
