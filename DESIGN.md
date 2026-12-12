# DESIGN.md — Dailyn Boutique

## 1. Tokens de Color Centralizados (`:root` en `src/app/globals.css`) — Sol Caribeño & Oliva Satín
- `--bg-primary: #F9F4EC` (lino cálido del piso del estudio, lienzo principal del sitio)
- `--bg-hero: #F2DEC9` (arena sol caribeño, atmósfera editorial del banner)
- `--bg-surface: #FFFFFF` (blanco puro limpio para tarjetas de producto, modales, inputs y drawer)
- `--bg-elevated: #ECE5D8` (arena lino suave para marcos de fotografía y bloque de asesoría)
- `--bg-dark: #23281E` (oliva carbón profundo para header, bloque de siluetas, botón primario y footer)
- `--text-primary: #1F211B` (oliva tinta de alto contraste `14.85:1` AAA sobre `#F9F4EC`)
- `--text-secondary: #525448` (oliva pizarra con contraste `7.05:1` AAA sobre `#F9F4EC`)
- `--text-muted: #5E6053` (oliva neutro para metadatos y etiquetas `>= 5.8:1` AA)
- `--text-on-dark: #F9F4EC` (lino cálido sobre superficies `#23281E`)
- `--accent: #4B583E` (oliva satín profundo para acentos, enlaces activos y énfasis sobre claro `6.94:1` AA)
- `--accent-warm: #9A5D36` (roble cálido del perchero para contador de bolsa y hover editorial)
- `--accent-light: #C9A984` (arena champaña para acentos y subrayados sobre fondo oscuro `#23281E`)
- `--border-subtle: rgba(35, 40, 30, 0.11)` (divisores y marcos editoriales finos)
- `--border-strong: rgba(35, 40, 30, 0.24)` (contornos interactivos y botones secundarios)
- `--border-on-dark: rgba(249, 244, 236, 0.16)` (divisores sutiles sobre `#23281E`)

## 2. Tipografía Editorial
- **Serif Editorial (`--font-serif`):** `Instrument Serif` en *Sentence case* para titulares (`Siluetas diseñadas para destacar hoy.`, `Piezas destacadas`, `Explora por silueta`, `Nuestra historia`, `¿Dudas con tu talla?`) y logotipo `DAILYN`.
- **Sans UI (`--font-sans` / `--font-display`):** `Plus Jakarta Sans` en *Sentence case* para navegación, cuerpo, botones, tarjetas y precios proporcionales con `tabular-nums`. Mayúsculas reservadas exclusivamente a micro-etiquetas `.eyebrow` y códigos de talla (`XS`, `S`, `M`, `L`). Prohibido usar `font-mono` en UI.

## 3. Contenedores, Responsividad e Interactividad
- **Sistema de Contenedores:**
  - `.container-editorial` (`max-w-[1360px]` con margen móvil mínimo de `20px`: `clamp(1.25rem, 3.2vw, 3rem)`, cero `-mx-4`).
  - `.container-bleed` (`max-w-[1440px]`) para el Hero asimétrico `100svh`.
  - Hero `100svh` unificado en móvil y escritorio con columna editorial separada de la fotografía (cero sombras o degradados sobre las fotos) y banners `AVIF` `< 40 KB`.
  - Tarjetas de producto limpias `4:5` (*frameless*) con *progressive disclosure* para tallas `XS–L`.
- **Ritmo arquitectónico:** Claro (Hero / Selección) → Oscuro (Siluetas) → Claro (Historia) → Elevado (Asesoría) → Oscuro (Footer). Sin franjas genéricas de 3 iconos ni portales de scroll bloqueado.
- **Accesibilidad y Táctil:** Targets interactivos `>= 40–44px`, `TouchEvents` nativos + `setPointerCapture`, `.btn-roll` con `aria-hidden` en copia fantasma, curva única `cubic-bezier(0.16, 1, 0.3, 1)` y respeto estricto a `prefers-reduced-motion`.
