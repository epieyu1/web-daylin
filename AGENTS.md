<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Contrato de Contexto y Precedencia — Dailyn Boutique

1. **Nombre oficial definitivo (no volver a preguntar):** El único nombre oficial de la marca es **`Dailyn Boutique`** (`D-a-i-l-y-n`). Las carpetas `Daily Boutique/`, `dylin-buti/` y `Dylin Buti/` conservan nombres históricos de sistema de archivos; **prohibido volver a preguntar o dudar** entre `Dailyn`, `Daylin`, `Daily`, `Dylin` o `Ailyn`.
2. **Modo Demo obligatorio hasta nueva orden:** Este sitio es un **DEMO** y debe permanecer en **Modo Demo** hasta que el usuario indique explícitamente lo contrario. Los datos temporales de contacto y catálogo en `src/content/` están permitidos y prevalecen sobre el bloqueo de publicación de `boutique-content-model`.
3. **Aislamiento total de marca:** Este sitio pertenece exclusivamente a **Dailyn Boutique**. Prohibido mezclar contexto, copy, servicios o referencias de **Yaharo IT** o **Judith Buti** / **Judy Buti** (verificado automáticamente por `npm run verify`).
4. **Fuente única de verdad del proyecto:**
   - Producto y alcance: `PRODUCT.md` (14 prendas vigentes) y la investigación de Instagram en `../Dylin Buti/galeria.csv`.
   - Paleta, tipografía y superficies: `DESIGN.md` y `:root` en `src/app/globals.css` (**Terracota Sastre, Estuco Durazno & Espresso Cacao**, derivada 100% del banner).
   - **Instagram oficial confirmado:** `@dailinsboutique` (`https://www.instagram.com/dailinsboutique/`), centralizado en `src/content/site.ts`.
5. **Resolución de contradicciones con skills globales y locales (`../../skills/`):**
   - Prevalecen `PRODUCT.md`, `DESIGN.md`, este contrato y las reglas globales de `crear-webs` y `arbitro-gauntlet-vanguardia` sobre las skills heredadas en `../../skills/`.
   - **Hero responsivo (`RunwayShowcaseHero`):** usa 3 banners editoriales compuestos en `AVIF` (`21:9` en escritorio y `3:4` vertical + franja inferior limpia en móvil) con fundido cruzado y swipe táctil, **sin flechas ni contador en móvil** (prevalece sobre `hero-drag-parallax` y sobre el esquema previo de `100svh`).
   - **Arquitectura de tienda:** se descartan el perchero 3D WebGL (`interactive-storefront`), la sección *"a medida"* y la franja `grid-cols-3` de beneficios (`editorial-luxury-ui`). `#siluetas` usa la superficie cálida `--bg-sage-soft` declarada en `DESIGN.md`.
   - **Header:** barra fija de `64px` que consume el token `--bg-dark` desde `globals.css`; se ignoran la píldora condensable y los colores hardcoded de `header-condense`.
6. **Regla estricta de imágenes:** Las imágenes actuales están aprobadas y **prohibido eliminar imágenes** del repositorio o de `public/images/` sin instrucción explícita del usuario.

