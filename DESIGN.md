# DESIGN.md — Daily Boutique

## 1. Tokens de Color Centralizados (`:root` en `src/app/globals.css`)
- `--bg-primary: #F4F6F9` (blanco perla frío, lienzo principal del sitio)
- `--bg-hero: #E6ECF2` (piedra azulada suave, atmósfera editorial del hero y portal)
- `--bg-surface: #FFFFFF` (blanco puro limpio para tarjetas de producto, modales, inputs y drawer)
- `--bg-elevated: #EBF0F5` (perla azulado sutil para marcos de fotografía, franjas y superficies hover)
- `--bg-dark: #162A45` (azul marino boutique profundo para header, banner editorial oscuro, portal y footer)
- `--text-primary: #0F1C2E` (marino tinta de alto contraste > 15:1)
- `--text-secondary: #334155` (pizarra azulada con contraste WCAG > 9.5:1)
- `--text-muted: #52637A` (gris acero refinado para metadatos >= 5.5:1)
- `--text-on-dark: #F4F6F9` (blanco perla sobre superficies `#162A45`)
- `--accent: #244B7A` (azul boutique editorial para titulares bicolores y acentos sobre claro)
- `--accent-warm: #2F669E` (azul acero intenso para CTA del banner oscuro y contador de bolsa)
- `--accent-light: #8BB8E8` (azul cielo acero para titulares bicolores y hover sobre fondo oscuro)
- `--border-subtle: rgba(22, 42, 69, 0.1)` (divisores y marcos editoriales finos)
- `--border-strong: rgba(22, 42, 69, 0.22)` (contornos interactivos y botones secundarios)

## 2. Tipografía Editorial
- **Serif Editorial (`--font-serif`):** `Instrument Serif` (logo `DAILY`, titulares bicolores `VISTE TU MOMENTO.`, `CURADO. CON ESTILO. TÚ.`, `TU ESTILO. TU HISTORIA.`, `ENCUENTRA TU SILUETA.`).
- **Sans UI (`--font-sans` / `--font-display`):** `Plus Jakarta Sans` (navegación, cuerpo, botones, tarjetas, precios proporcionales con `tabular-nums` y eyebrows en mayúsculas con `tracking-[0.22em]`). Prohibido usar fuente monoespaciada de código para precios de tarjetas o eyebrows de sección.

## 3. Contenedores, Responsividad e Interactividad
- **Sistema de Contenedores:**
  - `.container-editorial` (`max-w-[1360px]` con padding fluido `px-4 sm:px-8 lg:px-12`) para grillas, navegación y beneficios.
  - `.container-bleed` (`max-w-[1440px]`) para secciones asimétricas a sangre.
  - Hero `100svh` unificado en móvil y escritorio sin miniaturas ni docks sobre la modelo.
  - Tarjetas de producto limpias `4:5` con *progressive disclosure* para tallas `XS–L`.
- **Accesibilidad y Táctil:** Targets interactivos `>= 44px`, reloj único `Lenis` + `gsap.ticker`, `.btn-roll` con `aria-hidden` en copia fantasma, View Transitions API con degradación limpia y respeto estricto a `prefers-reduced-motion`.
