---
name: Tarjetas de data storytelling
description: Usar al mostrar métricas, KPIs o resultados de proyectos dentro del portafolio en forma de tarjetas: valor, contexto, comparación y fuente, con gráficos honestos y accesibles.
---

# Tarjetas de data storytelling

## Objetivo

Convertir números en historias cortas y verificables. Cada tarjeta debe responder **qué pasó, cuánto importa y de dónde sale el dato**.

## Anatomía obligatoria de una tarjeta

| Elemento | Regla |
| -------- | ----- |
| Etiqueta | Nombre corto de la métrica (`Precisión del modelo`, no `Resultado`). |
| Valor | Cifra grande, con unidad (`94,2%`, `3.1s`, `+18%`). |
| Contexto | Comparación explícita: `vs. baseline 81%`, `vs. mes anterior`. |
| Período | Cuándo se midió (`2024 Q3`, `últimos 30 días`). |
| Fuente | De dónde viene (`dataset interno`, `Kaggle 2024`, `benchmark propio`). |

Nunca muestres un número suelto: sin contexto es decoración.

## Reglas de honesty

1. **Ejes desde cero** en barras. Si se trunca un eje, marcarlo visiblemente.
2. **No escalas engañosas**: mismo ancho = mismo significado; evitar áreas 3D.
3. **Si no hay dato real, no lo inventes.** Usar `—` y explicar la ausencia.
4. **Redondeo coherente:** porcentajes con 1 decimal, conteos enteros, tiempos con 1 decimal y unidad.
5. **Delta con signo y dirección:** `+12 pp` (puntos porcentuales) para porcentajes, no `+12%` si es una diferencia de porcentajes.

## Accesibilidad y responsive

- El valor y su etiqueta deben leerse como texto real, no como imagen.
- Contraste AA; el color nunca es el único indicador (usar también `↑`/`↓` o palabras `sube`/`baja`).
- Tarjetas en grid: `repeat(auto-fit, minmax(240px, 1fr))` para que se apilen solas en móvil.
- En pantallas pequeñas, priorizar valor + etiqueta; contexto y fuente pueden ir debajo, pero no desaparecer.
- Tablas alternativas o `aria-label` descriptivo cuando haya un gráfico.

## Plantilla mínima

```html
<article class="kpi-card">
  <p class="kpi-label">Precisión</p>
  <p class="kpi-value">94,2%</p>
  <p class="kpi-delta">↑ 13,2 pp vs. baseline</p>
  <p class="kpi-meta">2024 Q3 · dataset interno (n=8.400)</p>
</article>
```

## Checklist

- [ ] ¿Cada tarjeta tiene etiqueta, valor, comparación, período y fuente?
- [ ] ¿Los ejes de barras empiezan en cero?
- [ ] ¿Se entiende el cambio sin depender solo del color?
- [ ] ¿Las tarjetas se apilan correctamente a 375px?
