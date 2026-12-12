# PRODUCT.md — Dailyn Boutique

## 1. Propósito
**Dailyn Boutique** es una boutique femenina contemporánea enfocada en tops, corsés estructurados, blusas en satén, conjuntos y vestidos por tallas (`XS`, `S`, `M`, `L`), combinando posicionamiento editorial limpio con asesoría y cierre de pedido directo por WhatsApp y envíos nacionales en Colombia.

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
Las fotografías reales puestas por la propietaria (`isRealPhoto`) lideran el Hero editorial en formato `AVIF` (`d13`, `d08`, `d12`, `d10`, `d11`), la selección destacada en Home (`d08`, `d12`, `d10`, `d11`) y el bloque de historia (`d12`).

## 4. Arquitectura de Portada y Rutas (Modo Persuade)
- **Portada (`/`):** 6 bloques con propósito único y ritmo alternado claro/oscuro:
  1. `SiteHeader` (4 enlaces sin solapamiento: `Inicio`, `Tienda`, `Envíos`, `Contacto` + Bolsa).
  2. `RunwayShowcaseHero` (`100svh` asimétrico: columna editorial con propósito de marca + fotografía limpia arrastrable en `AVIF` `< 40 KB`, sin degradados sobre la modelo).
  3. `#seleccion` — 4 piezas destacadas con tarjetas *frameless* táctiles y acceso único a `/tienda`.
  4. `#siluetas` (superficie oscura) — entrada única por categoría hacia `/tienda?categoria=...`.
  5. `#historia` (superficie clara) — bloque editorial compacto de marca con `next/image`.
  6. `#asesoria` (superficie elevada) — cierre de conversión directa por WhatsApp + `SiteFooter`.
- **Catálogo unificado:** `/tienda` concentra filtros, búsqueda y ordenamiento; `/coleccion` redirige a `/tienda`, manteniendo activas las 14 fichas en `/coleccion/[slug]`.
- **Páginas de soporte:** `/bolsa`, `/envios`, `/preguntas`, `/legales/[doc]` (`datos`, `privacidad`, `cambios`, `terminos`).
