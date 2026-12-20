# Taller colaborativo · [Nombre del emprendimiento]

## 1. Datos

| Campo | Valor |
|---|---|
| Equipo | Equipo N |
| Integrantes | Apellido Nombre · Apellido Nombre · Apellido Nombre · Apellido Nombre |
| Emprendimiento | Qué ofrece y para quién (2 líneas) |
| Figma | enlace con permiso de lectura |
| Repositorio | https://github.com/usuario/proyecto |
| Commit de main revisado | `a1b2c3d` (el último, después de fusionar todos los pull requests) |
| `npm run lint` en main | sin errores |

## 2. Reparto

| Integrante | Usuario de GitHub | Componentes a cargo | Rama de su pull request |
|---|---|---|---|
| Apellido Nombre | @usuario | `ProductCard` | `taller/product-card` |
| | | | |
| | | | |
| | | | |

## 3. La app del emprendimiento

| Pregunta | Respuesta |
|---|---|
| Frames de Figma programados | |
| Componentes (ver `MAPA_FIGMA.md`) | |
| Qué parte del diseño no pudieron programar todavía y por qué | |

Dónde está cada requisito de la sección 3 de la tarea:

| Requisito | Cómo se ve en la app | Archivo(s) | Commit (enlace) |
|---|---|---|---|
| R1 Del diseño a componentes | | | |
| R2 La marca del emprendimiento (CSS Modules) | | | |
| R3 El catálogo desde los datos | | | |
| R4 La acción principal del negocio | captura `Taller_U2_Equipo_N_devtools.png` | | |
| R5 Lo que cambia según los datos | | | |
| R6 Filtro o búsqueda | | | |
| R7 Un efecto útil | | | |

La revisión con los 8 criterios está en `MAPA_FIGMA.md`, en la raíz del repositorio.

## 4. Aporte por integrante

Una fila por integrante: los requisitos en los que trabajó y lo que corrigió en la revisión de los 8 criterios.

| Integrante | Componente | Requisitos (R1 a R7) | Corrección de la revisión de 8 criterios | Commits |
|---|---|---|---|---|
| Apellido Nombre | `ProductCard` | R1, R3 (lista con `key`), R4 | Props `text1` → `name` y `price` | enlace a sus commits |
| | | | | |
| | | | | |
| | | | | |

Peguen aquí el fragmento de código que más les costó, con una línea sobre por qué:

```jsx
// código
```

## 5. Accesibilidad

Herramienta usada: Lighthouse / axe DevTools / las dos.

| Integrante | Componente | Lighthouse o axe (antes → después) | Teclado (antes → después) | Nombre accesible y rol (panel Accessibility) | Commit de la corrección |
|---|---|---|---|---|---|
| Apellido Nombre | `ProductCard` | 89 → 100 · *Image elements do not have [alt]* → `alt` descriptivo | El «botón» era un `div` y no recibía el foco → `<button type="button">` | botón «Agregar al pedido» · artículo «Café de altura» | enlace |
| | | | | | |
| | | | | | |
| | | | | | |

## 6. Pull requests y dificultades

| Pull request | Autor | Revisó y aprobó | Comentario de la revisión (resumen) | Fusionado |
|---|---|---|---|---|
| enlace · componente | | | | |

| # | Integrante | Síntoma | Causa | Solución |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |

## 7. Uso de IA

| Herramienta | Quién la usó | Para qué | Qué cambiamos |
|---|---|---|---|
| | | | |
