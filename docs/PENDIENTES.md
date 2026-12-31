# Pendientes

## Falta decidir

1. **El problema principal.** Hoy está el fiado como ejemplo. Al elegirlo, editar `mainProblem` en `src/data/content.js` y poner `provisional: false`. Mientras siga provisorio, `npm run dev` muestra una etiqueta amarilla y `npm run build` avisa; el público no ve la etiqueta.

   | Candidato | Título posible | Captura | ¿Se prueba en la demo? |
   |---|---|---|---|
   | Fiado (recomendado) | ¿Cuánta plata te deben hoy? | `cliente-cuenta` | Sí |
   | Precios viejos | Tu proveedor aumentó el lunes. ¿Seguís vendiendo al precio anterior? | `productos` o `producto-listas` | Sí |
   | La caja no cierra | Falta plata en la caja. ¿Fue un vuelto, un retiro o un error? | `caja` | Sí |
   | Mercadería vencida | Cada producto vencido que tirás es plata que ya pagaste | `vencimientos` | Sí |
   | No sé cuánto gano | Vendiste todo el mes. ¿Cuánto ganaste? | `reportes-resumen` | No |

   Conviene uno que se pueda probar en la demo. Si se elige uno que hoy está en «También resuelve esto», sacarlo de esa lista (`problemGroups`) y sumar el fiado ahí.

2. **Dominio propio**, o usar el que da Vercel (hoy `page-sistema-ventas.vercel.app`).

3. **Datos de quien vende** para las páginas legales: nombre o razón social, CUIT y domicilio. Van en `legal.owner` de `src/data/content.js`; mientras estén vacíos no se muestran y `npm run build` avisa.

## Falta hacer

- Hacer revisar los textos legales por un profesional antes de empezar a vender.
- Después de publicar: probar una dirección que no existe (tiene que dar 404) y que la descarga siga funcionando con las protecciones de `vercel.json`.
- Probar el botón de WhatsApp desde un celular.
- Probar una descarga completa desde la página publicada, en una PC con Windows.
- Sumar los videos de publicidad cuando estén elegidos: conviene subirlos a YouTube o Instagram y enlazarlos, para no hacer pesada la página.

## Ideas para más adelante

- Contar visitas y descargas con Vercel Analytics. Hay que actualizar `/privacidad` y `/cookies`, y permitirlo en `Content-Security-Policy` (`vercel.json`).
- Opiniones de clientes reales, cuando los haya y con su permiso.
