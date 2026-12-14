# DESIGN.md — Dailyn Boutique

## 1. Tokens de Color Centralizados (`:root` en `src/app/globals.css`) — Editorial Lino, Estuco & Terracota Apastelado (100% derivados del Banner)
- `--bg-primary: #F2E2D2` (travertino tostado apastelado que elimina cortes blancos planos y conecta orgánicamente con el banner)
- `--bg-hero: #F2DAC6` (estuco durazno de campaña medido directamente de la pared izquierda de `hero-desktop-01..02.avif`)
- `--bg-surface: #FBF4EC` (marfil seda cálido sin blanco clínico frío para tarjetas, modales, inputs y drawer)
- `--bg-elevated: #EAD3C1` (terracota apastelado suave con textura `.bg-stucco` para `#historia` y superficies secundarias)
- `--bg-sage-soft` / `--bg-soft: #E7CEBA` (durazno arcilla suave con textura `.bg-stucco` para `#siluetas`)
- `--bg-dark: #332118` (espresso cacao profundo extraído del corsé de encaje y sombras cálidas del banner para cabecera, pie de página y botones primarios)
- `--text-primary: #2A1B14` (tinta cacao profunda con contraste AAA `> 12:1` sobre `#F2E2D2` y `#EAD3C1`)
- `--text-secondary: #543B2E` (madera roble tostado oscuro para subtítulos y párrafos secundarios `> 6.5:1`)
- `--text-muted: #684C3E` (roble canela para metadatos y etiquetas AA `>= 5.0:1` incluso sobre `#E7CEBA`)
- `--text-on-dark: #FCF7F1` (travertino marfil sobre `#332118`, contraste AAA `14.3:1`)
- `--accent: #8D4031` (terracota sastre extraído del conjunto de `hero-desktop-03.avif`, AA `>= 5.2:1` sobre `#F2E2D2`)
- `--accent-warm: #7E392B` (carmín terracota profundo para hover, contador de bolsa y CTA de acento, AAA `7.5:1` con `--text-on-dark`)
- `--accent-light: #EAD1BC` (seda champaña / arena dorada para subrayados activos y encabezados sobre `#332118`, AAA `9.9:1`)
- `--banner-bg: #F2DAC6` · `--banner-surface: #F2E2D2` · `--banner-ink: #2A1B14` · `--banner-ink-muted: #4A3226` (contraste AA `>= 5.3:1` garantizado incluso sobre el estuco interior del marco móvil `#C7A991`) · `--banner-accent: #8D4031`
- `--border-subtle: rgba(51, 33, 24, 0.12)` · `--border-strong: rgba(51, 33, 24, 0.24)` · `--border-on-dark: rgba(252, 247, 241, 0.16)`

## 2. Sistema Tipográfico Responsivo Unificado (`Plus Jakarta Sans`)
- **Familia Única en el 100% de las Secciones (`--font-display` / `--font-sans`):** `Plus Jakarta Sans` variable (`200–800`), cargada como única fuente web en `src/app/layout.tsx`. El logotipo `Dailyn` en `BrandLogo.tsx` usa trazos vectoriales SVG (`BrandSignature.tsx`). Cero `Instrument Serif`, cero `JetBrains Mono` y cero `font-mono` en UI (`tabular-nums` para precios y contadores).
- **Escala estandarizada de 4 dispositivos con progresión conjunta de tamaño y peso óptico (Móvil `< 768px` · Tablet `768–1023px` · Laptop `1024–1439px` · Escritorio `>= 1440px`):**
  - **Hero H1 (`.type-hero` + `StrokeText`):** `26px / 700` móvil · `36px / 700` tablet · `48px / 750` laptop · `60px / 800` escritorio
  - **Título de página H1 (`.type-h1` / `.display-l`):** `24px / 600` móvil · `30px / 650` tablet · `36px / 700` laptop · `42px / 700` escritorio
  - **Título de sección H2 (`.type-h2` / `.serif-section`):** `20px / 600` móvil · `25px / 600` tablet · `30px / 650` laptop · `34px / 700` escritorio
  - **Subtítulo / Bloque H3 (`.type-h3` / `.display-m`):** `16px / 550` móvil · `18px / 600` tablet · `20px / 600` laptop · `22px / 650` escritorio
  - **Cuerpo (`.type-body`):** `14px / 400` móvil · `14.5px / 400` tablet · `15px / 400` laptop · `16px / 450` escritorio
  - **UI / Tarjeta / Nav (`.type-ui` / `.type-body-sm`):** `12.5px / 500` móvil · `13px / 500` tablet · `13.5px / 500` laptop · `14px / 550` escritorio
  - **Precios (`.type-price` / `.type-price-lg`):** `13px–19px / 600` móvil · `13.5px–21px / 600` tablet · `14px–24px / 650` laptop · `14.5px–26px / 700` escritorio (`tabular-nums`)
  - **Antetítulo / Meta (`.eyebrow` / `.type-meta`):** `10px / 600` móvil · `10.5px / 600` tablet · `11px / 600` laptop · `11.5px / 650` escritorio (uppercase)
  - **Botones CTA (`.btn-*` / `.btn-card`):** `11.5px / 600` (`10.5px` card) móvil · `12px / 600` (`11px` card) tablet · `12.5px / 600` (`11.5px` card) laptop · `13px / 650` (`12px` card) escritorio

## 3. Contenedores, Alineación Geométrica e Interactividad
- **Eje Geométrico Único (`.container-editorial`):**
  - `max-width: 1360px` con `padding-inline: clamp(1.25rem, 3.2vw, 3rem)` compartido sin excepciones por `SiteHeader`, la capa textual del `RunwayShowcaseHero`, todas las secciones de Home (`#seleccion`, `#siluetas`, `#historia`, `#asesoria`), `/tienda`, `/coleccion/[slug]`, `/bolsa`, `/envios`, `/preguntas`, `/legales/[doc]`, estados `404`/`error` y `SiteFooter` (`Delta = 0.0px` en el eje vertical izquierdo en todos los dispositivos).
  - En móvil (`< 768px`), el título del `RunwayShowcaseHero` se centra exactamente en las coordenadas medidas del marco de madera fotográfico (`left-[22.3%] right-[17.7%] top-[3%] h-[44%]`, eje `52.3%`) y su barra inferior usa `.container-editorial`.
  - Grillas de `12/12` columnas cerradas simétricamente en `#historia` (`5 + 1 + 6`), ficha de producto (`6 + 1 + 5`, visor alineado al `100%` con su tira inferior de vistas) y Footer (`4 + 2 + 3 + 3` desde `md:`).
  - Tarjetas de producto limpias unificadas en proporción `4:5` (`aspect-[4/5]`) y grillas con espaciado uniforme (`gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10`).
- **Ritmo arquitectónico cálido con textura `.bg-stucco`:** Header (`--bg-dark` `#332118`) → Hero (`--banner-bg` `#F2DAC6` / `--banner-surface` `#F2E2D2`) → Selección (`--bg-primary` `#F2E2D2` + estuco) → Siluetas (`--bg-sage-soft` `#E7CEBA` + estuco) → Historia (`--bg-elevated` `#EAD3C1` + estuco) → Asesoría (`--bg-primary` `#F2E2D2` + estuco) → Footer (`--bg-dark` `#332118`).
- **Tarjetas ligeras sin botones cliché:** Fotografía `4:5` con borde sutil `rounded-[6px]` sobre `--bg-surface` (`#FBF4EC`), controles circulares discretos de bolsa y vista rápida, y píldoras editoriales redondeadas (`Comprar · Talla` que despliega `XS–L` + `Ver producto`).
- **CTAs editoriales sin saturación oscura:** `Conocer la tienda` en marfil seda (`bg-bg-surface/90`) y `Consultar por WhatsApp` en durazno arcilla suave (`bg-bg-sage-soft`) para evitar repetir bloques oscuros `#332118` en el cuerpo de la portada.
- **Accesibilidad y Táctil:** Targets interactivos `>= 40–44px`, `TouchEvents` nativos + `setPointerCapture`, `.btn-roll` con `aria-hidden` en copia fantasma, curva única `cubic-bezier(0.16, 1, 0.3, 1)` y respeto estricto a `prefers-reduced-motion`.
