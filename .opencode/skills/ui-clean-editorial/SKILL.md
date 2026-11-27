---
name: UI editorial limpia
description: Usar al diseñar o revisar la interfaz del portafolio con estética editorial limpia: tipografía jerárquica, mucho espacio en blanco, palette neutra y contraste alto. Aplica a HTML/CSS, React o cualquier static site del proyecto.
---

# UI editorial limpia

## Objetivo

Que el portafolio se lea como una **revista técnica**: contenido primero, decoración mínima. Priorizar claridad y legibilidad sobre efectos visuales.

## Reglas obligatorias

1. **Una sola jerarquía tipográfica.** Define 3–4 tamaños (`--fs-xs`, `--fs-body`, `--fs-h2`, `--fs-display`) y úsalos de forma consistente. Nada de tamaños arbitrarios.
2. **Espacio en blanco generoso.** Usa una escala de espaciado (4/8/16/24/40/64 px). Más padding entre secciones que dentro de ellas.
3. **Palette neutra + un acento.** Fondo `#FFFFFF` o `#FAFAF8`, texto `#111111`, gris `#6B6B6B` solo para metadata, un único color de acento oscuro (`#0B4F8A`). Máximo 3 colores de texto.
4. **Sin ruido visual.** Prohibido: gradientes, sombras decorativas, glassmorphism, animaciones que no aporten, emojis como viñetas. Bordes finos (`1px solid #E5E5E5`) en lugar de sombras.
5. **Contraste AA.** Mínimo 4.5:1 para texto normal y 3:1 para texto grande. Verifica con herramienta antes de dar por terminado.
6. **Tema claro fijo.** No implementar modo oscuro ni `@media (prefers-color-scheme: dark)` salvo petición explícita.
7. **Grid y alignment.** Usar CSS Grid para la estructura de página y Flexbox para componentes. Mismo `max-width` (p. ej. 1100px) en todas las secciones.
8. **Texto legible.** Mínimo 16px base, interlineado 1.6, ancho de línea 60–75 caracteres en párrafos largos.

## Estructura recomendada de una sección

```html
<section class="section">
  <p class="eyebrow">01 — Perfil</p>
  <h2 class="section-title">Título claro y concreto</h2>
  <p class="section-lead">Una frase que explique por qué importa.</p>
  <!-- contenido -->
</section>
```

## Checklist

- [ ] ¿Hay una sola escala tipográfica y de espaciado?
- [ ] ¿El contraste cumple WCAG AA?
- [ ] ¿No hay gradientes ni sombras decorativas?
- [ ] ¿El ancho máximo es consistente entre secciones?
- [ ] ¿Se lee bien en una captura de pantalla a 1366px sin scroll horizontal?
