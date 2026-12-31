# Pendientes

## Falta decidir

1. **Dominio propio**, o usar el que da Vercel (hoy `page-sistema-ventas.vercel.app`).

2. **Datos de quien vende** para las páginas legales: nombre o razón social, CUIT y domicilio. Van en `legal.owner` de `src/data/content.js`; mientras estén vacíos no se muestran y `npm run build` avisa.

## Falta hacer

- Hacer revisar los textos legales por un profesional antes de empezar a vender.
- Después de publicar: probar una dirección que no existe (tiene que dar 404) y que la descarga siga funcionando con las protecciones de `vercel.json`.
- Probar el botón de WhatsApp desde un celular.
- Probar una descarga completa desde la página publicada, en una PC con Windows.
- Sumar los videos de publicidad cuando estén elegidos: conviene subirlos a YouTube o Instagram y enlazarlos, para no hacer pesada la página.

## Ideas para más adelante

- Contar visitas y descargas con Vercel Analytics. Hay que actualizar `/privacidad` y `/cookies`, y permitirlo en `Content-Security-Policy` (`vercel.json`).
- Opiniones de clientes reales, cuando los haya y con su permiso.
