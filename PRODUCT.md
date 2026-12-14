# PRODUCT.md — Dailyn Boutique

## 1. Propósito y Estado
**Dailyn Boutique** es una boutique femenina contemporánea enfocada en tops, corsés estructurados, blusas en satén, conjuntos y vestidos por tallas (`XS`, `S`, `M`, `L`), combinando posicionamiento editorial limpio con asesoría y cierre de pedido directo por WhatsApp y envíos nacionales en Colombia.

- **Estado actual:** **Modo Demo activo** (mantenido así hasta indicación explícita del usuario; Instagram oficial confirmado: [@dailinsboutique](https://www.instagram.com/dailinsboutique/)).

## 2. Catálogo Vigente (14 piezas reales)
1. **d01** — *Top Malla Dorada* (`Tops`, `$145.000 COP`)
2. **d02** — *Top Malla Plateada* (`Tops`, `$149.000 COP`)
3. **d03** — *Corsé Encaje Romántico* (`Corsés`, `$168.000 COP`)
4. **d04** — *Top Translúcido Noir* (`Tops`, `$135.000 COP`)
5. **d05** — *Vestido Corsé Pedrería* (`Vestidos`, `$215.000 COP`)
6. **d06** — *Conjunto Sastre Carmín* (`Conjuntos`, `$245.000 COP`)
7. **d07** — *Top Peplum Botánico* (`Tops`, `$138.000 COP`)
8. **d08** — *Blusa Aurora* (`Blusas`, `$155.000 COP`)
9. **d09** — *Blusa Satén Mostaza Studio* (`Blusas`, `$155.000 COP`)
10. **d10** — *Blusa Satén Oliva* (`Blusas`, `$155.000 COP`)
11. **d11** — *Crop Top Anudado Leopardo* (`Tops`, `$129.000 COP`)
12. **d12** — *Top Halter Coral* (`Tops`, `$132.000 COP`)
13. **d13** — *Top Bikini Rib Rojo* (`Tops`, `$125.000 COP`) — nuevo ingreso
14. **d14** — *Top Halter Satín Fucsia* (`Tops`, `$128.000 COP`) — nuevo ingreso

## 3. Regla de visibilidad
El Hero editorial de campaña usa los 3 banners compuestos en formato `AVIF` (`hero-desktop-01..03.avif` en escritorio `21:9` y `hero-mobile-01..03.avif` en móvil `3:4`, `<= 80 KB`), mientras que las fotografías reales puestas por la propietaria (`isRealPhoto`) lideran la selección destacada en Home (`d08`, `d12`, `d10`, `d11`), el orden destacado de `/tienda` (junto con los nuevos ingresos `d13` y `d14`) y el bloque de historia (`d12`).

## 4. Arquitectura de Portada y Rutas (Modo Persuade)
- **Portada (`/`):** 6 bloques con propósito único y ritmo tonal cálido:
  1. `SiteHeader` (barra fija de `64px` en `--bg-dark` con 4 enlaces sin solapamiento: `Inicio`, `Tienda`, `Envíos`, `Contacto` + Bolsa).
  2. `RunwayShowcaseHero` (banner editorial responsivo en `AVIF` `<= 80 KB`: `21:9` en escritorio con controles completos y `3:4` vertical + franja inferior limpia en móvil sin flechas ni contador, con fundido cruzado y swipe táctil).
  3. `#seleccion` (`--bg-primary`) — 4 piezas destacadas con tarjetas *frameless* táctiles y acceso único a `/tienda`.
  4. `#siluetas` (`--bg-sage-soft`, arena seda suave) — entrada única por categoría hacia `/tienda?categoria=...`.
  5. `#historia` (`--bg-primary`) — bloque editorial compacto de marca con `next/image`.
  6. `#asesoria` (`--bg-elevated`) — cierre de conversión directa por WhatsApp + `SiteFooter` (`--bg-dark`).
- **Catálogo unificado:** `/tienda` concentra filtros, búsqueda y ordenamiento; `/coleccion` redirige a `/tienda`, manteniendo activas las 14 fichas en `/coleccion/[slug]`.
- **Páginas de soporte:** `/bolsa`, `/envios`, `/preguntas`, `/legales/[doc]` (`datos`, `privacidad`, `cambios`, `terminos`).
