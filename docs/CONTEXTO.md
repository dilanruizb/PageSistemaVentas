# Contexto y decisiones

Primera versión: 31/12/2026, hecha en el proyecto de Claude «SistemaVentas». Desde acá sigue en un proyecto nuevo.

## Pedido original

> Vamos a crear una página para presentar el sistema de ventas, en la que va a haber un problema principal (el que vamos a decidir después), y cómo lo resuelve, qué problemas resuelve aparte del principal, una forma de contactarme por WhatsApp e Instagram, y varias cosas que quiero que analices para agregarle a la página si lo ves necesario. También quiero que se pueda descargar el instalador, para la demo. Este va a estar en un repo aparte, quiero que uses las mismas tecnologías que en el portafolio y que sea Mobile First.

## Decidido por DilanRuizB

- WhatsApp 11 2255-8637, con un botón que abre un mensaje ya escrito.
- Instagram: https://www.instagram.com/disoft.sistemas
- El precio no se muestra: se consulta por WhatsApp. Puede que cobre por mes.
- La página le habla a cualquier comercio.
- El problema principal es no saber cuánto se gana, porque le pasa a cualquier comercio. Antes se había elegido el fiado, que pasó a «También resuelve esto». La ganancia (bruta estimada) está en Reportes, que necesita licencia: la sección lo aclara.
- Se publica en Vercel, como el portafolio.
- En el celular no aparece el botón de descarga, porque el programa no funciona ahí (`src/hooks/useDevice.js`).
- Lleva términos y condiciones, privacidad y cookies. Sin nombre, CUIT ni domicilio: sólo DISOFT y el WhatsApp.
- Mandó dos logos (rectangular y redondo) y pidió que Claude eligiera.

## Elegido por Claude (se puede cambiar)

- Logo rectangular en el encabezado, sobre blanco porque sus letras son azul oscuro. El redondo va en el pie y en el ícono de la pestaña.
- Colores tomados del logo. Letras Montserrat (títulos), Figtree (textos) y Caveat (sólo el cuaderno).
- El enlace de WhatsApp usa `5491122558637`: 54 de Argentina, 9 de celular y el número. **Falta probarlo desde un celular.**
- En una PC con Windows el botón descarga el instalador. En Mac o Linux ofrece mandarse el enlace.
- Se agregó: capturas con ampliación, demo contra licencia, pasos para instalar, aviso de la advertencia de Windows, preguntas frecuentes y barra fija en el celular.
- Cookies: hay página, pero no cartel, porque el sitio no usa cookies y no hay nada que aceptar.
- Páginas legales según la Ley 25.326 (datos personales) y la [Disposición 954/2025](https://www.boletinoficial.gob.ar/detalleAviso/primera/330827/20250904) (botones de arrepentimiento y de baja: hay que responder con un código dentro de las 24 horas).
- Las protecciones del sitio están en `vercel.json`. Si se suma un servicio externo (videos, estadísticas), hay que permitirlo en `Content-Security-Policy`.

## De dónde sale el instalador

- Se publica en el repositorio público [Ventas-Actualizaciones](https://github.com/dilanruizb/Ventas-Actualizaciones/releases).
- `src/hooks/useInstaller.js` le pide a la API de GitHub la última versión, así que la página no se toca con cada versión nueva.
- Si GitHub no responde, usa el enlace fijo `installer.fallback` de `src/data/content.js` (hoy la 1.1.21).
- El archivo tiene que seguir llamándose `SistemaVentas-Setup-<versión>.exe`.

## De dónde salen las capturas

Del manual, en el repositorio `Ventas`: `DOCUMENTACION_MANUAL_USUARIO/20_FUENTE/img/`. Tienen datos inventados. Son de la versión 1.1.21. La de Reportes (`reportes-resumen` y `detalle-ganancia`) se sacó del sistema instalado, con ventas de muestra.
