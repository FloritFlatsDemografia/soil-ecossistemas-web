# Soil Ecossistemas Paisagismo – web

Web estática (HTML, CSS y JS sin dependencias) publicada con GitHub Pages:
https://soilecossistemas.com.br/

## Estructura
- `index.html` – página principal
- `css/site.css` – todos los estilos (colores al principio, en `:root`)
- `js/site.js` – contacto, lista de proyectos y formulario de presupuesto
- `img/` – fotos en `.webp`, cada una en dos tamaños: `nombre.webp` (1200 px) y `nombre-sm.webp` (600 px)
- Guías para Google: `paisagismo-em-londrina.html`, `manutencao-de-jardim-londrina.html`, `jardinagem-para-condominios-londrina.html`, `pomar-e-horta-em-casa.html`
- `privacidade.html`, `404.html`, `sitemap.xml`, `robots.txt`

## Cambiar WhatsApp, teléfono o email
En `js/site.js`, al principio, edita `const CONTATO = { ... }`. Se actualiza en toda la web.
(En `index.html` el teléfono y el email también aparecen escritos dentro del bloque `application/ld+json` para Google: cámbialos ahí también.)

## Añadir un proyecto
1. Sube las fotos a `img/` en los dos tamaños (`proyecto-1.webp` y `proyecto-1-sm.webp`).
2. En `js/site.js`, añade un objeto a `const PROJETOS = [ ... ]` con `titulo`, `onde`, `texto`, `cat` (`jardins`, `pomares`, `arvores` o `manutencao`), `fotos` y `plantas` (lista de `['Nombre común', 'Nombre científico']`).
3. `grande:true` hace que la tarjeta ocupe el doble.

Las fotos actuales salen del Instagram @soil.ecossistemas.
