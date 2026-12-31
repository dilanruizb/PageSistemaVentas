// Todos los textos y datos de la página están acá. Los componentes sólo los muestran.
// Antes de sumar una promesa nueva, mirá docs/PRODUCTO.md (qué hace el sistema y qué no prometer).

export const site = {
  name: "Sistema de Ventas",
  brand: "DISOFT",
  title: "Sistema de Ventas para comercios | DISOFT",
  description:
    "Vendé, cobrá y controlá stock, caja y cuentas corrientes desde la PC de tu comercio, sin depender de internet. Probalo 30 días gratis.",
};

export const contact = {
  // Formato internacional sin signos: 54 (Argentina) + 9 (celular) + 11 + número.
  whatsappNumber: "5491122558637",
  whatsappLabel: "11 2255-8637",
  instagramUrl: "https://www.instagram.com/disoft.sistemas",
  instagramLabel: "@disoft.sistemas",
  messages: {
    general: "¡Hola! Vi la página del Sistema de Ventas de DISOFT y quiero hacerte una consulta.",
    price: "¡Hola! Vi la página del Sistema de Ventas de DISOFT y quiero saber el precio para mi comercio.",
    install: "¡Hola! Estoy instalando la demo del Sistema de Ventas de DISOFT y necesito ayuda.",
    withdraw: "Hola. Quiero arrepentirme de la compra del Sistema de Ventas de DISOFT. Nombre: . Fecha de compra: .",
    cancel: "Hola. Quiero dar de baja el servicio del Sistema de Ventas de DISOFT. Nombre: .",
    data: "Hola. Quiero consultar, corregir o borrar los datos personales míos que tengas. Nombre: .",
  },
};

// La última versión se busca sola en GitHub (src/hooks/useInstaller.js).
// Estos datos son el respaldo si esa consulta falla: conviene actualizarlos cada tanto.
export const installer = {
  repo: "dilanruizb/Ventas-Actualizaciones",
  fallback: {
    version: "1.1.21",
    url: "https://github.com/dilanruizb/Ventas-Actualizaciones/releases/download/v1.1.21/SistemaVentas-Setup-1.1.21.exe",
    sizeMb: 87,
  },
};

export const nav = [
  { href: "/#problema", label: "Qué resuelve" },
  { href: "/#pantallas", label: "Pantallas" },
  { href: "/#demo", label: "Demo y licencia" },
  { href: "/#descargar", label: "Cómo instalarlo" },
  { href: "/#preguntas", label: "Preguntas" },
];

export const hero = {
  title: "Vendé, cobrá y controlá tu negocio desde una sola PC",
  text: "El Sistema de Ventas lleva el mostrador, la caja, el stock y las cuentas de tus clientes. Funciona aunque se corte internet.",
  facts: ["30 días de prueba gratis", "Windows 10 y 11", "Para cualquier comercio"],
  image: { name: "pos", width: 1704, height: 1074, alt: "Punto de venta con cuatro productos cargados y el total a cobrar" },
  detail: { src: "/capturas/detalle-total.webp", width: 405, height: 197 },
};

// El problema que va destacado debajo de la portada. `provisional: true` avisa que falta decidirlo.
export const mainProblem = {
  provisional: false,
  title: "Vendiste todo el mes. ¿Sabés cuánto ganaste?",
  text: "Que entre plata no quiere decir que estés ganando. Si no sabés cuánto te costó lo que vendiste, trabajás todo el mes a ciegas.",
  before: {
    title: "Haciendo la cuenta a mano",
    // `struck` muestra el renglón tachado.
    lines: [
      { text: "Vendí en el mes", amount: "350.440" },
      { text: "Me costó (falta una boleta)", amount: "???" },
      { text: "Gané", amount: "140.000", struck: true },
      { text: "Gané, creo", amount: "95.000", struck: true },
      { text: "¿Cuánto gané?", amount: "???" },
    ],
  },
  after: {
    title: "Con el Sistema de Ventas",
    full: true,
    image: {
      name: "reportes-resumen",
      width: 1704,
      height: 1074,
      alt: "Resumen del período con las ventas, las compras y la ganancia bruta estimada",
    },
    detail: { src: "/capturas/detalle-ganancia.webp", width: 274, height: 180 },
  },
  solutions: [
    { title: "Cargás cuánto te cuesta cada cosa", text: "Cada producto tiene su costo al lado del precio de venta." },
    { title: "Ves la ganancia estimada", text: "Elegís las fechas y el sistema descuenta el costo de lo que vendiste. Los gastos, como el alquiler o la luz, van aparte.", full: true },
    { title: "Comparás con el período anterior", text: "Ves si vendiste más o menos que antes y lo exportás a Excel o PDF.", full: true },
  ],
  note: "En la demo ya ves las ventas del mes y el costo de cada producto. El resumen con la ganancia viene con la licencia.",
};

// `full: true` marca lo que necesita la licencia (no está en la demo).
export const problemGroups = [
  {
    id: "mostrador",
    title: "En el mostrador",
    items: [
      { problem: "Se forma cola porque se cobra a mano", solution: "Escaneás, el total se calcula solo y se maneja todo con el teclado." },
      { problem: "Un cliente se olvidó algo y frena la fila", solution: "Dejás la venta en espera y atendés al siguiente." },
      { problem: "Paga una parte en efectivo y otra por transferencia", solution: "Combinás formas de pago y el vuelto sale calculado." },
      { problem: "Las ofertas se aplican de memoria", solution: "El 3x2, los combos y los descuentos por día u horario se aplican solos al cobrar.", full: true },
    ],
  },
  {
    id: "stock",
    title: "Precios y stock",
    items: [
      { problem: "Subió el costo y seguís vendiendo al precio viejo", solution: "Actualizás los precios por categoría, marca o proveedor, con vista previa y opción de deshacer." },
      { problem: "Mostrador, reparto y mayorista tienen precios distintos", solution: "Cada lista lleva los suyos y se imprime o se guarda en PDF." },
      { problem: "Se tira mercadería vencida", solution: "El sistema avisa qué vence en los próximos 30 días, cuánto queda y cuánto vale." },
      { problem: "Falta justo lo que más se vende", solution: "La lista de reposición te dice qué comprar, cuánto y a qué proveedor.", full: true },
    ],
  },
  {
    id: "plata",
    title: "La plata",
    items: [
      { problem: "La caja no cierra y nadie sabe por qué", solution: "Cada ingreso y cada retiro queda registrado, y el cierre calcula la diferencia." },
      { problem: "Fiás y no sabés cuánto te deben", solution: "Cada cliente tiene su cuenta, con su saldo, su límite y la deuda separada en 30, 60 y 90 días." },
      { problem: "No sabés cuánto le debés a cada proveedor", solution: "Cada uno tiene su cuenta, con compras, pagos y saldo.", full: true },
      { problem: "Se te pasa la fecha de un cheque", solution: "La cartera avisa cuáles hay que depositar y cuáles se debitan pronto.", full: true },
    ],
  },
  {
    id: "control",
    title: "Cuando no estás",
    items: [
      { problem: "No podés estar siempre en el local", solution: "Cada empleado entra con su usuario y hace sólo lo que le permitís." },
      { problem: "Alguien anuló una venta o cambió un precio", solution: "Queda registrado quién lo hizo y cuándo.", full: true },
      { problem: "Se rompe la PC y se pierde todo", solution: "La copia automática te permite recuperar los datos si la guardás en un pendrive o disco externo." },
      { problem: "Se corta internet", solution: "Seguís vendiendo: el sistema funciona sin conexión." },
    ],
  },
];

export const screens = [
  { name: "inicio", width: 2037, height: 1149, title: "Inicio", text: "Las ventas del día, la caja, lo que te deben y lo que falta." },
  { name: "pos-cobrar", width: 1430, height: 1097, title: "Cobrar", text: "Efectivo, transferencia, QR, tarjetas o cuenta corriente." },
  { name: "caja", width: 1704, height: 1074, title: "Caja", text: "Lo que entró, lo que salió y lo que tiene que haber." },
  { name: "cliente-cuenta", width: 1704, height: 1074, title: "Cuentas corrientes", text: "Cuánto te debe cada cliente y desde cuándo." },
  { name: "productos", width: 1704, height: 1074, title: "Productos", text: "Precios, costos y stock, con importación desde Excel." },
  { name: "vencimientos", width: 1704, height: 1074, title: "Vencimientos", text: "Qué vence, cuándo y cuánta plata es." },
  { name: "reposicion", width: 1704, height: 1074, title: "Lista de reposición", text: "El pedido de cada proveedor, listo para copiar.", full: true },
  { name: "promociones", width: 1704, height: 1074, title: "Promociones", text: "Combos, 3x2 y descuentos por día y horario.", full: true },
  { name: "reportes-resumen", width: 1704, height: 1074, title: "Reportes", text: "El resumen del período, para exportar a Excel o PDF.", full: true },
];

export const plans = {
  demo: {
    title: "Demo",
    lead: "30 días gratis",
    text: "Para probarla con tus productos y tus clientes.",
    items: ["Punto de venta e historial", "Caja", "Clientes y cuentas corrientes", "Productos, precios y stock", "Configuración y copias de seguridad"],
  },
  license: {
    title: "Licencia",
    lead: "Consultá el precio por WhatsApp",
    text: "Todo lo de la demo, y además:",
    items: ["Compras y lista de reposición", "Proveedores y cheques", "Promociones", "Gastos y estado contable", "Reportes y auditoría"],
  },
  note: "Al activar la licencia seguís con los mismos datos que cargaste en la demo. Cada licencia es para una PC.",
};

export const steps = [
  { title: "Descargá el instalador", text: "Desde la PC donde vas a vender. Tiene que tener Windows 10 u 11 de 64 bits." },
  { title: "Instalalo", text: "Trae todo lo que necesita. No hace falta instalar nada más." },
  { title: "Creá tu usuario y empezá", text: "Los 30 días de prueba corren desde el primer uso." },
];

// En el celular no hay botón de descarga: se muestra esto en su lugar.
export const mobileDownload = {
  short: "La demo se descarga desde una PC con Windows.",
  title: "Descargala desde tu PC",
  text: "El programa funciona en Windows. Abrí esta página en la computadora donde lo vas a usar y ahí vas a ver el botón de descarga.",
  share: "Mandarme el enlace de la página",
};

export const windowsNotice = {
  title: "Windows puede mostrar una advertencia al instalar",
  text: "Aparece porque el instalador todavía no tiene firma digital. Si lo descargaste desde esta página, tocá «Más información» y después «Ejecutar de todas formas».",
};

export const faqs = [
  { q: "¿Funciona sin internet?", a: "Sí. Vendés, cobrás y consultás sin conexión. Internet sólo hace falta para descargar el programa y sus actualizaciones." },
  { q: "¿Cuánto cuesta?", a: "Escribime por WhatsApp, contame qué comercio tenés y te paso el precio.", whatsapp: "price" },
  { q: "¿Qué pasa cuando terminan los 30 días?", a: "Tus datos no se borran. Podés consultarlos, cerrar la caja y hacer copias de seguridad. Para seguir vendiendo con el sistema necesitás la licencia." },
  { q: "¿En cuántas PC lo puedo usar?", a: "La licencia es para una PC. Varios empleados pueden usarla, cada uno con su usuario. No conecta varias PC entre sí." },
  { q: "¿Sirve para mi rubro?", a: "Sirve para comercios que venden productos por unidad, por bulto o por peso. No maneja talles ni colores: cada variante se carga como un producto aparte." },
  { q: "¿Hace factura electrónica?", a: "No. Emite tickets y comprobantes internos, que no son válidos como factura." },
  { q: "¿Qué necesito además de la PC?", a: "Nada obligatorio. Si tenés lector de códigos de barras, impresora de tickets de 58 u 80 mm o balanza que imprime etiquetas, los podés usar." },
  { q: "¿Lo puedo usar en el celular?", a: "No, es un programa para PC con Windows. La demo se descarga desde la computadora donde la vas a usar." },
];

// Páginas legales. Si cambia cómo funciona la página o cómo se vende, hay que actualizarlas junto con `updated`.
export const legal = {
  updated: "31 de diciembre de 2026",
  // PENDIENTE: completar con los datos de quien vende. Lo que está vacío no se muestra y `npm run build` avisa.
  owner: { name: "", taxId: "", address: "" },
  nav: [
    { href: "/terminos", label: "Términos y condiciones" },
    { href: "/privacidad", label: "Privacidad" },
    { href: "/cookies", label: "Cookies" },
    { href: "/arrepentimiento", label: "Botón de arrepentimiento" },
    { href: "/arrepentimiento#baja", label: "Botón de baja de servicio" },
  ],
  pages: [
    {
      path: "/terminos",
      title: "Términos y condiciones | DISOFT",
      heading: "Términos y condiciones",
      description: "Condiciones de uso de la página, la demo y la licencia del Sistema de Ventas de DISOFT.",
      intro: "Estas son las condiciones para usar esta página, la demo y el Sistema de Ventas.",
      sections: [
        { title: "Qué es el sistema", text: ["Es un programa de punto de venta y gestión para comercios. Funciona en PC con Windows 10 u 11 de 64 bits y guarda los datos en esa PC."] },
        { title: "La demo", text: ["Es gratis y dura 30 días desde el primer uso. Trae las funciones que se detallan en la página principal; las marcadas como «Con licencia» no están incluidas.", "Cuando termina, tus datos no se borran: podés consultarlos, cerrar la caja y hacer copias de seguridad. Descargar la demo no te obliga a comprar."] },
        { title: "La licencia", text: ["Cada licencia sirve para una PC. El precio, la forma de pago y lo que incluye se acuerdan por WhatsApp antes de contratar.", "La licencia te permite usar el programa en tu comercio. No te permite revenderlo, copiarlo para otros ni modificarlo. El programa y la marca siguen siendo de DISOFT."] },
        { title: "Facturación", text: ["El sistema emite tickets y comprobantes internos, que no son válidos como factura. No hace factura electrónica: cumplir con las obligaciones fiscales de tu comercio queda a tu cargo."] },
        { title: "Tus datos y las copias de seguridad", text: ["Los datos que cargás son tuyos y quedan en tu PC. Guardá copias en un pendrive o disco externo y comprobá cada tanto que estén al día: si la PC se rompe y no hay una copia afuera, los datos se pueden perder."] },
        { title: "Precios, saldos y avisos", text: ["El sistema calcula con lo que se carga. Revisá precios, stock y vencimientos antes de tomar decisiones: los avisos ayudan, pero no reemplazan ese control."] },
        { title: "Descarga segura", text: ["El instalador oficial es el que se descarga desde esta página, que lo toma de GitHub. No uses copias que te lleguen por otro lado."] },
        { title: "Esta página", text: ["Las capturas usan datos de ejemplo y pueden cambiar con cada versión. Los enlaces a WhatsApp, Instagram y GitHub llevan a servicios de otras empresas, que tienen sus propias condiciones."] },
        {
          title: "Ley y reclamos",
          text: ["Se aplican las leyes de la República Argentina. Nada de lo escrito acá limita los derechos que te da la Ley 24.240 de Defensa del Consumidor cuando corresponda.", "Si tenés un problema, escribime primero por WhatsApp. También podés reclamar ante Defensa del Consumidor."],
          links: [{ href: "https://www.argentina.gob.ar/servicio/iniciar-un-reclamo-ante-defensa-de-las-y-los-consumidores", label: "Iniciar un reclamo en Defensa del Consumidor" }],
        },
      ],
    },
    {
      path: "/privacidad",
      title: "Política de privacidad | DISOFT",
      heading: "Política de privacidad",
      description: "Qué datos se usan en la página del Sistema de Ventas de DISOFT, para qué y cómo pedir que se borren.",
      intro: "Esta página no te pide datos: no tiene formularios, registro ni herramientas que midan tus visitas.",
      sections: [
        { title: "Si me escribís", text: ["Por WhatsApp o Instagram recibo tu número o usuario y lo que me cuentes. Lo uso para responderte, pasarte un precio, activar la licencia o ayudarte con el sistema. No vendo esos datos ni los uso para otra cosa.", "Me los das porque querés: si no los compartís, quizás no pueda responderte."] },
        {
          title: "Servicios de otras empresas",
          text: ["Como en cualquier página, hay empresas que reciben datos técnicos, como tu dirección de internet (IP) y tu navegador, y pueden procesarlos fuera de la Argentina:"],
          items: [
            "Vercel, que aloja la página.",
            "GitHub, de donde sale el instalador. Desde una computadora, la página también le consulta cuál es la última versión.",
            "WhatsApp e Instagram, sólo si tocás esos botones.",
          ],
        },
        { title: "Lo que cargás en el sistema", text: ["Tus ventas, clientes y productos se guardan en tu PC, no en esta página. Si cargás datos de tus clientes, vos sos responsable de cuidarlos.", "Si para ayudarte me mandás una captura o una copia de tus datos, la uso sólo para eso."] },
        { title: "Cuánto tiempo los guardo", text: ["Guardo las conversaciones mientras hagan falta para atenderte o para cumplir una obligación legal. Podés pedirme que las borre."] },
        {
          title: "Tus derechos",
          text: [
            "Según la Ley 25.326 podés pedir gratis qué datos tuyos tengo, y que los corrija, actualice o borre. El plazo de respuesta es de 10 días corridos para consultarlos y de 5 días hábiles para corregirlos o borrarlos.",
            "Si no te respondo o la respuesta no alcanza, podés denunciarlo ante la Agencia de Acceso a la Información Pública, que es el organismo que controla el cumplimiento de esa ley.",
          ],
          whatsapp: { message: "data", label: "Pedir por mis datos" },
          links: [{ href: "https://www.argentina.gob.ar/aaip/datospersonales/derechos", label: "Tus derechos, según la Agencia de Acceso a la Información Pública" }],
        },
      ],
    },
    {
      path: "/cookies",
      title: "Cookies | DISOFT",
      heading: "Cookies",
      description: "La página del Sistema de Ventas de DISOFT no usa cookies.",
      intro: "Esta página no usa cookies. Por eso no te aparece un cartel para aceptarlas.",
      sections: [
        { title: "Qué son", text: ["Son archivos chicos que una página guarda en tu navegador, por ejemplo para recordarte o para mostrarte publicidad."] },
        { title: "Qué pasa acá", text: ["No guardo cookies propias, no hay publicidad y no se sigue lo que hacés en la página."] },
        { title: "Cuando salís de la página", text: ["WhatsApp, Instagram y GitHub pueden usar sus propias cookies cuando abrís sus enlaces. Eso lo decide cada empresa y lo podés manejar desde tu navegador."] },
        { title: "Si esto cambia", text: ["Si algún día la página empieza a usar cookies que no sean indispensables, lo voy a avisar acá y te voy a pedir permiso antes."] },
      ],
    },
    {
      path: "/arrepentimiento",
      title: "Arrepentimiento y baja | DISOFT",
      heading: "Arrepentimiento y baja",
      description: "Cómo arrepentirte de una compra o dar de baja el servicio del Sistema de Ventas de DISOFT.",
      intro: "Desde acá podés cancelar una compra reciente o pedir la baja. No hace falta registrarse.",
      sections: [
        {
          id: "arrepentimiento",
          title: "Botón de arrepentimiento",
          text: [
            "Si contrataste a distancia como consumidor, tenés 10 días corridos para arrepentirte, sin explicar el motivo y sin costo.",
            "La ley prevé excepciones, por ejemplo cuando la compra se usa para una actividad comercial. Ante la duda, escribime igual y lo vemos.",
          ],
          whatsapp: { message: "withdraw", label: "Quiero arrepentirme" },
        },
        {
          id: "baja",
          title: "Botón de baja de servicio",
          text: ["Si tenés un servicio contratado y no querés seguir, pedí la baja por acá."],
          whatsapp: { message: "cancel", label: "Quiero dar de baja" },
        },
        { title: "Qué pasa después", text: ["Dentro de las 24 horas te mando por WhatsApp un código que identifica tu pedido. Puedo pedirte algún dato para confirmar que sos vos."] },
        { title: "Si estás usando la demo", text: ["No tenés que dar de baja nada: es gratis y no se renueva. Si no la querés más, desinstalala desde Windows."] },
      ],
    },
  ],
};
