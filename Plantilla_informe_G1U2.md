# Taller colaborativo · Vitrina Pop

## 1. Datos

| Campo | Valor |
|---|---|
| Equipo | G1U2 |
| Integrantes | Carrasco Carlos · Villacreces Mateo · Arana Estefanía · Aguilar Byron |
| Emprendimiento | Vitrina Pop es una tienda virtual de figuras Funko Pop dirigida a coleccionistas de anime, películas, series y videojuegos. Permite visualizar un catálogo de productos, filtrar por categoría y disponibilidad, y agregar productos a un carrito de compras. |
| Figma | https://www.figma.com/design/e4KNkxqNwLQx0vKvsQ07hH/Vitrina-Pop?node-id=0-1&p=f |
| Repositorio | https://github.com/CarlosCarrasco18/vitrina-pop |
| Commit de main revisado | Pendiente de verificar el último commit después de fusionar la pull request #7. |
| `npm run lint` en main | Pendiente de ejecutar la verificación final en la rama `main`. |

## 2. Reparto

| Integrante | Usuario de GitHub | Componentes a cargo | Rama de su pull request |
|---|---|---|---|
| Carrasco Carlos | @CarlosCarrasco18 | ProductCard y Cart | `main` (commit 1, proyecto base) y `taller/cart` (#4) |
| Villacreces Mateo | @Villacreces | Header y StockFilter | `taller/header` (#1) y `taller/stock-filter` (#5) |
| Arana Estefanía | @EstefaniaArana | Panel y CategoryFilter | `taller/panel` (#2) y `taller/category-filter` (#6) |
| Aguilar Byron | @Raxii | Footer y SaveCart | `taller/footer` (#3) y `taller/save-cart` (#7) |

## 3. La app del emprendimiento

| Pregunta | Respuesta |
|---|---|
| Frames de Figma programados | `Inicio - Desktop`, implementado mediante el componente raíz `App`. |
| Componentes (ver `MAPA_FIGMA.md`) | `Header`, `Panel`, `ProductCard`, `CategoryFilter`, `StockFilter`, `Cart`, `SaveCart` y `Footer`. |
| Qué parte del diseño no pudieron programar todavía y por qué | Pendiente de confirmar con el equipo. |

Dónde está cada requisito de la sección 3 de la tarea:

| Requisito | Cómo se ve en la app | Archivo(s) | Commit (enlace) |
|---|---|---|---|
| R1 Del diseño a componentes | El diseño se divide en componentes React independientes, con sus respectivos archivos y estilos. | `src/components/` y archivos `.module.css` | [PR #1](https://github.com/CarlosCarrasco18/vitrina-pop/pull/1), [PR #2](https://github.com/CarlosCarrasco18/vitrina-pop/pull/2) y [PR #3](https://github.com/CarlosCarrasco18/vitrina-pop/pull/3) |
| R2 La marca del emprendimiento (CSS Modules) | Identidad visual basada en colores morados y amarillos, tipografía Fredoka y estilos propios para las tarjetas y botones. | `src/index.css`, `src/components/*.module.css` | Commit inicial y PR #5 y #6 |
| R3 El catálogo desde los datos | Los seis productos y las categorías se obtienen de archivos de datos independientes, y la lista se arma con `map` y `key={product.id}`. | `src/data/products.js`, `src/App.jsx` | [PR #4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4) y [PR #6](https://github.com/CarlosCarrasco18/vitrina-pop/pull/6) |
| R4 La acción principal del negocio | El botón «Agregar al carrito» permite incorporar productos al carrito y actualizar el estado de la aplicación. | `ProductCard.jsx`, `App.jsx`, `Cart.jsx` | PR #4 |
| R5 Lo que cambia según los datos | Cambian los estados de disponibilidad, los botones, el contador del carrito y los mensajes cuando no hay productos o el carrito está vacío. | `src/App.jsx`, `ProductCard.jsx`, `Header.jsx`, `Cart.jsx` | PR #4, PR #5 y PR #6 |
| R6 Filtro o búsqueda | Se combinan los filtros de categoría y disponibilidad para mostrar los productos correspondientes. | `src/App.jsx`, `CategoryFilter.jsx`, `StockFilter.jsx` | PR #5 y PR #6 |
| R7 Un efecto útil | El título de la pestaña se actualiza según el carrito y se muestra el tiempo transcurrido desde que se guarda. | `Header.jsx`, `SaveCart.jsx`, `src/App.jsx` | PR #5 y PR #7 (pendiente de confirmar) |

La revisión con los ocho criterios se documenta en `MAPA_FIGMA.md`, ubicado en la raíz del repositorio.

## 4. Aporte por integrante

| Integrante | Componente | Requisitos (R1 a R7) | Corrección de la revisión de 8 criterios | Commits |
|---|---|---|---|---|
| Carrasco Carlos | ProductCard y Cart | R1, R3, R4 y R5 | Criterio 7: el dato «en el carrito» vivía en cada ProductCard (`useState` local) y pasó a `App`, que lo baja por props. Criterio 4: las tarjetas estaban escritas a mano y pasaron a `map` con `key={product.id}`. Criterio 6: los botones repetidos no decían de qué Funko eran; ahora tienen `aria-describedby`, y cada «Quitar» del carrito tiene un `aria-label` con el nombre del Funko. | [Commit 1](https://github.com/CarlosCarrasco18/vitrina-pop/commit/3dd791f) y [PR #4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4) |
| Villacreces Mateo | Header y StockFilter | R1, R5, R6 y R7 | Se modificó el Header para recibir los productos mediante props y calcular el contador del carrito. Se implementó `useEffect` para actualizar el título de la pestaña y se incorporó `aria-live="polite"` al contador. En StockFilter se añadió `aria-pressed` para identificar el filtro seleccionado. | PR #1 y PR #5 |
| Arana Estefanía | Panel y CategoryFilter | R1, R2, R5 y R6 | Se incorporó `aria-labelledby` al Panel mediante `useId`, proporcionando un nombre accesible a la sección. En CategoryFilter se vinculó el elemento `label` con el `select` mediante `htmlFor` e identificadores generados con `useId`. | PR #2 y PR #6 |
| Aguilar Byron | Footer y SaveCart | R1 y R7 | Se implementó el Footer recibiendo los integrantes mediante props y utilizando `map` con una clave estable. En SaveCart se incorporó la limpieza de `setInterval` mediante `clearInterval` y la recuperación del carrito guardado mediante un inicializador de `useState`. | PR #3 y PR #7 (pendiente) |

**Fragmento de código representativo: filtros combinados**

```jsx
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

const visibleProducts = products.filter(
  (product) =>
    stockOptions[stock].test(product) &&
    (category === "Todas" || product.category === category),
);
```

Este fragmento, de `src/App.jsx`, combina los dos filtros. `stockOptions[stock].test` decide la disponibilidad (todos, solo disponibles o solo agotados), y la categoría se compara con la elegida en el `select`, donde «Todas» deja pasar cualquiera. La dificultad consistió en combinar las dos condiciones sin guardar en el estado una lista que puede calcularse en cada render a partir de `products`.

## 5. Accesibilidad

Herramienta usada: Lighthouse, en modo Navegación, dispositivo Escritorio y categoría Accesibilidad.

| Integrante | Componente | Lighthouse o axe (antes → después) | Teclado (antes → después) | Nombre accesible y rol (panel Accessibility) | Commit de la corrección |
|---|---|---|---|---|---|
| Carrasco Carlos | ProductCard y Cart | 100 antes; no se volvió a medir después, porque el cambio se comprobó con el teclado y el panel Accessibility. | Antes: con Tab se llegaba a los botones, pero los cinco decían «Agregar al carrito» y el de Eleven (agotado) se saltaba → Después: Eleven ya no tiene botón y muestra **Agotado**; con algo en el carrito, Tab también llega a «Quitar» y «Vaciar carrito». | Antes: botón «Agregar al carrito» sin atributos ARIA, que no decía de qué Funko era → Después: el botón tiene `aria-describedby="product-1-name"`, que da como descripción el nombre del Funko («Goku»), y cada «Quitar» tiene un `aria-label` con el nombre del Funko. | [PR #4](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4) |
| Villacreces Mateo | Header y StockFilter | 98 → 100. Se corrigió el orden jerárquico de los encabezados mediante la incorporación de un `h2` en el Panel. | Antes, Tab saltaba directamente al botón de Goku. Después, permite acceder a los botones del filtro «Mostrar». | Antes: el encabezado no tenía atributos ARIA ni mostraba el carrito, y la pestaña decía solo «Vitrina Pop» → Después: el contador «Tu carrito: N Funkos» usa `aria-live="polite"`, la pestaña dice «En tu carrito: N · Vitrina Pop» y los botones del filtro incorporan `aria-pressed`. | PR #5 |
| Arana Estefanía | Panel y CategoryFilter | Antes: 91 en la ventana normal → Después: 100 en una ventana InPrivate. Los hallazgos del 91 correspondían a una extensión del navegador, no al proyecto. | Antes: no había filtro por categoría → Después: Tab llega al selector «Categoría», con las flechas se cambia la categoría y al hacer clic en la palabra «Categoría» se enfoca el selector. | Antes: la sección del Panel no tenía nombre (rol *generic*) → Después: la sección «Nuestros Funkos» usa `aria-labelledby` y es una región con nombre; el selector tiene el nombre accesible «Categoría». | PR #6 |
| Aguilar Byron | Footer y SaveCart | Antes: 100 → Después: pendiente de medir. | Antes: el pie de página no aparecía → Después: pendiente de comprobar que «Guardar mi carrito» se alcanza con Tab. | Antes: no había `<footer>` dentro de `#root`, porque `App.jsx` no usaba el Footer (se agregó en el commit 5) → Después: el pie (rol *contentinfo*) con la lista del equipo y el mensaje de confirmación con `aria-live="polite"`; pendiente de comprobar en el panel Accessibility. | PR #7 (pendiente) |

## 6. Pull requests y dificultades

### Pull requests

| Pull request | Autor | Revisó y aprobó | Comentario de la revisión (resumen) | Fusionado |
|---|---|---|---|---|
| [#1 · Header](https://github.com/CarlosCarrasco18/vitrina-pop/pull/1) | Villacreces Mateo | EstefaniaArana | Se indicó que el ícono de la bolsa era decorativo y debía ocultarse a los lectores de pantalla mediante `aria-hidden="true"`. | Sí |
| [#2 · Panel](https://github.com/CarlosCarrasco18/vitrina-pop/pull/2) | Arana Estefanía | Raxii | Se revisó la implementación del componente Panel y se aprobó la propuesta. El resumen específico del comentario debe completarse con el texto de la revisión. | Sí |
| [#3 · Footer](https://github.com/CarlosCarrasco18/vitrina-pop/pull/3) | Aguilar Byron | CarlosCarrasco18 | Se verificó que Footer estuviera en su propio archivo y utilizara la etiqueta semántica `<footer>`. También se identificó que faltaba incorporarlo en `App.jsx`, lo que se corrigió posteriormente. | Sí |
| [#4 · Cart](https://github.com/CarlosCarrasco18/vitrina-pop/pull/4) | Carrasco Carlos | Villacreces Mateo | Se incorporaron nombres accesibles específicos para los botones «Quitar», identificando el Funko correspondiente mediante `aria-label`. | Sí |
| [#5 · StockFilter](https://github.com/CarlosCarrasco18/vitrina-pop/pull/5) | Villacreces Mateo | Raxii | Se incorporó `aria-pressed` a los botones de disponibilidad para indicar cuál filtro se encuentra seleccionado. | Sí |
| [#6 · CategoryFilter](https://github.com/CarlosCarrasco18/vitrina-pop/pull/6) | Arana Estefanía | CarlosCarrasco18 | Se vinculó el `label` con el selector mediante `useId` y `htmlFor`, mejorando su identificación y accesibilidad. | Sí |
| [#7 · SaveCart](https://github.com/CarlosCarrasco18/vitrina-pop/pull/7) | Aguilar Byron | CarlosCarrasco18 | Pendiente de incorporar el comentario de revisión y la aprobación final. | Pendiente |

### Dificultades

| # | Integrante | Síntoma | Causa | Solución |
|---|---|---|---|---|
| 1 | Villacreces Mateo | Git mostraba el mensaje «not a git repository». | La terminal estaba ubicada en la carpeta del archivo ZIP y los comandos se habían escrito en una sola línea. | Clonar el repositorio y ejecutar los comandos individualmente. |
| 2 | Villacreces Mateo | VS Code abría una carpeta diferente a la del repositorio. | Se había abierto la carpeta descomprimida en Descargas. | Ingresar a la carpeta correcta del repositorio y actualizar la rama main. |
| 3 | Arana Estefanía | Git mostraba «not a git repository». | La terminal estaba ubicada dentro de una carpeta del ZIP y no en el repositorio. | Abrir la carpeta correcta del proyecto desde VS Code o ingresar mediante `cd`. |
| 4 | Arana Estefanía | PowerShell mostraba un error de `Get-Process`. | Se había copiado como comando el texto del indicador de la terminal. | Ejecutar únicamente los comandos, sin copiar el indicador de ubicación. |
| 5 | Arana Estefanía | Lighthouse mostraba una puntuación de 91 con dos advertencias. | Una extensión del navegador agregaba elementos ajenos al proyecto. | Realizar la medición en una ventana InPrivate sin extensiones. |
| 6 | Equipo | Una pull request se fusionó antes de recibir la aprobación. | Se realizó la fusión sin completar previamente la revisión. | Incorporar posteriormente la aprobación mediante un comentario concreto. |
| 7 | Equipo | Las imágenes de los Funkos tenían tamaños diferentes y algunos fondos grises. | Las imágenes provenían de distintas fuentes y no tenían un formato uniforme. | Normalizar las imágenes a PNG de 400 × 400 píxeles, conservando sus proporciones y eliminando los fondos grises. |

## 7. Uso de IA

| Herramienta | Quién la usó | Para qué | Qué cambiamos |
|---|---|---|---|
| ChatGPT | Integrantes del equipo | Como apoyo para mejorar los estilos CSS de los componentes, ajustar aspectos visuales y resolver errores puntuales de código. | Se revisaron las sugerencias, se adaptaron los estilos a la identidad visual de Vitrina Pop y se verificó el funcionamiento de las soluciones. |
| Claude (Anthropic) | Carrasco Carlos, con el resto del equipo en las reuniones | Generar el código y los estilos de los 8 componentes siguiendo el libro «React sin magia» y la prueba de votación, repartirlos en los 8 commits, armar la guía de comandos de Git, guiar las revisiones de las pull requests y las mediciones de accesibilidad, y preparar las fotos de los Funkos (400 × 400). | Se analizaron las propuestas, se ajustaron al proyecto y se comprobaron los cambios antes de incorporarlos al repositorio. |

---

## Verificaciones pendientes antes de entregar

Borrar esta sección antes de exportar el informe a PDF.

- [ ] Confirmar qué parte del diseño no se pudo implementar o indicar que se implementó todo lo previsto.
- [ ] Confirmar que el frame de Figma se llama `Inicio - Desktop`.
- [ ] Completar el resumen concreto del comentario de revisión de Raxii en la PR #2.
- [ ] Commit 8: PR #7 aprobada y fusionada; completar la fila de Byron en las secciones 5 y 6.
- [ ] Completar el hash del último commit de `main`.
- [ ] Ejecutar `npm run lint` en `main` y registrar el resultado.
- [ ] Tomar las capturas `Taller_U2_Equipo_N_devtools.png` y `Taller_U2_Equipo_N_accesibilidad.png`.
- [ ] Verificar que Figma tenga permiso «Cualquiera con el enlace · puede ver» y que abra en incógnito.
- [ ] Exportar este archivo a PDF como `Taller_U2_Equipo_N.pdf`, con el número del equipo en lugar de la N.
