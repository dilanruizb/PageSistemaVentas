# Página del Sistema de Ventas

Antes de empezar leé `docs/CONTEXTO.md`, `docs/PRODUCTO.md` y `docs/PENDIENTES.md`. Comandos y mapa de archivos: `README.md`.

## Reglas

- Responder y escribir los textos en español rioplatense, claro y sin tecnicismos.
- Mobile first: los estilos base son para celular y los `@media (min-width)` suman. Probar en 375 px y en 1366 px.
- No agregar una promesa que no esté respaldada en `docs/PRODUCTO.md`. No inventar clientes, opiniones ni resultados.
- No mostrar precio ni decir «pago único»: se consulta por WhatsApp.
- Lo que no está en la demo lleva `full: true` en `src/data/content.js` y se muestra como «Con licencia».
- Los textos van en `src/data/content.js`, no en los componentes.
- Mismas tecnologías que el portafolio (React, Vite, React Router, CSS propio). No sumar otras sin preguntar.
- Ramas `feature/...` o `fix/...`; no poner «claude» en el nombre.
- Mostrar el cambio y preguntar antes de abrir un PR.
