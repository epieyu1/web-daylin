# DESIGN.md — Dailyn Boutique

## 1. Tokens de Color Centralizados (`:root` en `src/app/globals.css`) — Salvia Satín & Arena Seda
- `--bg-primary: #FDFBF8` (porcelana marfil luminosa, lienzo limpio de galería cálida que deja brillar las prendas)
- `--bg-hero: #F2E2D4` (arena cálida del banner)
- `--bg-surface: #FFFFFF` (blanco puro limpio para tarjetas de producto, modales, inputs y drawer)
- `--bg-elevated: #F5EDE4` (arena seda suave tomada de la luz del banner para bloques secundarios y asesoría)
- `--bg-sage-soft: #F5EDE4` (arena seda suave para «Explora por silueta / Catálogo unificado», continuidad cálida sin choques fríos ni saturación oscura)
- `--bg-dark: #4E5449` (salvia piedra para cabecera, pie de página y botones primarios de conversión)
- `--text-primary: #3B4037` (salvia tinta suave con contraste AAA sobre `#FDFBF8` y `#F5EDE4`)
- `--text-secondary: #5E6458` (salvia humo para subtítulos y textos secundarios AA)
- `--text-muted: #6B7165` (piedra salvia para metadatos y etiquetas AA)
- `--text-on-dark: #FDFBF8` (porcelana marfil sobre `#4E5449`, contraste AAA)
- `--accent: #6B725F` (salvia satín tomada de la blusa del Banner 1 para acentos y enlaces activos)
- `--accent-warm: #565C4C` (salvia profunda para hover, contador de bolsa y énfasis discreto)
- `--accent-light: #E8DFD3` (arena clara para acentos y subrayados sobre `#4E5449`)
- `--border-subtle: rgba(78, 84, 73, 0.11)` (divisores y marcos editoriales finos)
- `--border-strong: rgba(78, 84, 73, 0.24)` (contornos interactivos y botones secundarios)
- `--border-on-dark: rgba(253, 251, 248, 0.18)` (divisores sutiles sobre `#4E5449`)

## 2. Sistema Tipográfico Responsivo Unificado (`Plus Jakarta Sans`)
- **Familia Única de Interfaz y Titulares (`--font-display` / `--font-sans`):** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`, `800`) en toda la tienda para máxima sincronía con la geometría rectangular y la paleta **Salvia Satín & Arena Perla**. `Instrument Serif` se reserva exclusivamente para el logotipo `DAILYN` en `BrandLogo.tsx`. Cero `font-mono` en UI (`tabular-nums` para precios y contadores).
- **Escala estandarizada de 3 niveles (Móvil `< 768px` · Tablet `768–1023px` · Laptop/Escritorio `>= 1024px`):**
  - **Hero H1 (`.type-hero`):** `26px` móvil · `44px` tablet · `64px` escritorio (`weight 800`, `-0.025em`)
  - **Título de página H1 (`.display-l`):** `26px` móvil · `34px` tablet · `42px` escritorio (`weight 700`, `-0.025em`)
  - **Título de sección H2 (`.serif-section`):** `22px` móvil · `28px` tablet · `34px` escritorio (`weight 600`, `-0.02em`)
  - **Subtítulo / Bloque H3 (`.display-m`):** `18px` móvil · `20px` tablet · `22px` escritorio (`weight 600`, `-0.015em`)
  - **Cuerpo (`.type-body`):** `14px` móvil · `15px` tablet · `15.5px` escritorio (`weight 400`, `line-height 1.62`)
  - **Tarjeta / Meta (`.type-body-sm` / `.type-price`):** `12.5px`/`13px` móvil · `13.5px`/`14px` tablet · `14px`/`14px` escritorio (`weight 500/600`, `tabular-nums`)
  - **Micro-etiqueta (`.eyebrow`):** `10px` móvil · `10.5px` tablet · `11px` escritorio (`weight 600`, uppercase)
  - **Botones CTA (`.btn-*`):** `12px` (`min-h 44px`) móvil · `13px` (`min-h 46px`) escritorio (`weight 600`)

## 3. Contenedores, Responsividad e Interactividad
- **Sistema de Contenedores:**
  - `.container-editorial` (`max-w-[1360px]` con margen móvil mínimo de `20px`: `clamp(1.25rem, 3.2vw, 3rem)`, cero `-mx-4`).
  - `.container-bleed` (`max-w-[1440px]`) para el Hero asimétrico `100svh`.
  - Hero `100svh` unificado en móvil y escritorio con columna editorial separada de la fotografía (cero sombras o degradados sobre las fotos) y banners `AVIF` `< 40 KB`.
  - Tarjetas de producto limpias `4:5` (*frameless*) con *progressive disclosure* para tallas `XS–L`.
- **Ritmo arquitectónico:** Claro (Hero / Selección) → Oscuro (Siluetas) → Claro (Historia) → Elevado (Asesoría) → Oscuro (Footer). Sin franjas genéricas de 3 iconos ni portales de scroll bloqueado.
- **Accesibilidad y Táctil:** Targets interactivos `>= 40–44px`, `TouchEvents` nativos + `setPointerCapture`, `.btn-roll` con `aria-hidden` en copia fantasma, curva única `cubic-bezier(0.16, 1, 0.3, 1)` y respeto estricto a `prefers-reduced-motion`.
