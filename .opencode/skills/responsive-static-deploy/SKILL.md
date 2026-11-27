---
name: Deploy estático responsive
description: Usar al construir y publicar el portafolio como sitio estático responsive: estructura sin dependencias innecesarias, rutas relativas, pruebas en móvil y publicación en GitHub Pages u otro host estático.
---

# Deploy estático responsive

## Objetivo

Que el portafolio funcione abriendo `index.html` en local **y** una vez publicado, sin romperse por rutas, build o dependencias.

## Reglas obligatorias

1. **Estático por defecto.** HTML/CSS/JS sin framework salvo que el proyecto lo requiera explícitamente. Si se usa Vite, fijar `base: './'` para GitHub Pages.
2. **Rutas relativas.** Usar `./assets/...`, nunca `/assets/...` ni rutas absolutas del sistema. Enlaces internos con `.html` explícito cuando haya subcarpetas.
3. **Mobile-first.** CSS base para 375px y `min-width` media queries hacia arriba. `meta viewport` siempre presente.
4. **Sin scroll horizontal.** Verificar a 375px, 768px y 1440px. Imágenes con `max-width: 100%; height: auto`.
5. **Sin secretos en el repo.** Nada de tokens, API keys ni rutas personales (`C:\Users\...`) en archivos publicados.
6. **Accesibilidad mínima.** `lang` en `<html>`, `alt` en imágenes decorativas (`alt=""`), foco visible, navegación por teclado.
7. **Performance.** Imágenes comprimidas y con `width`/`height` para evitar layout shift. Fuentes del sistema o `font-display: swap`.

## Estructura recomendada

```
Portafolio/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/
└── .nojekyll   # solo si el host es GitHub Pages
```

## Verificación local

```sh
python -m http.server 8000
# abrir http://localhost:8000
```

Probar también abriendo `index.html` directamente: si algo falla solo ahí, es un problema de rutas absolutas.

## Checklist antes de publicar

- [ ] ¿Abre bien con `python -m http.server` y como archivo local?
- [ ] ¿Sin scroll horizontal a 375 / 768 / 1440 px?
- [ ] ¿Todas las rutas son relativas?
- [ ] ¿No hay secretos ni rutas de tu PC en el código?
- [ ] ¿Imágenes con `alt` y dimensiones?
- [ ] ¿`base` configurado si hay build y va a GitHub Pages?
- [ ] ¿`index.html` en la raíz de la rama/publicación?
