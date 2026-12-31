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
  { href: "/#descargar", label: "Descargar" },
  { href: "/#preguntas", label: "Preguntas" },
];

export const hero = {
  title: "Vendé, cobrá y controlá tu negocio desde una sola PC",
  text: "El Sistema de Ventas lleva el mostrador, la caja, el stock y las cuentas de tus clientes. Funciona aunque se corte internet.",
  facts: ["30 días de prueba gratis", "Windows 10 y 11", "Para cualquier comercio"],
  image: { name: "pos", width: 1704, height: 1074, alt: "Punto de venta con cuatro productos cargados y el total a cobrar" },
  detail: { src: "/capturas/detalle-total.webp", width: 405, height: 197 },
};

// PENDIENTE: el problema principal todavía no está decidido.
// El fiado es un ejemplo provisorio. Para cambiarlo alcanza con editar este bloque
// (docs/PENDIENTES.md tiene otros candidatos ya escritos) y poner `provisional: false`.
export const mainProblem = {
  provisional: true,
  title: "¿Cuánta plata te deben hoy?",
  text: "Si la respuesta está en un cuaderno, no la sabés. Lo que no se anotó se pierde, y lo que se anotó mal se discute con el cliente.",
  before: {
    title: "Con el cuaderno",
    // `struck` muestra el renglón tachado.
    lines: [
      { text: "Ana", amount: "3.950", struck: true },
      { text: "Ana (pagó 3.000?)", amount: "950" },
      { text: "Señora de la vuelta", amount: "???" },
      { text: "Ana, yerba y queso", amount: "11.690" },
      { text: "Jorge", amount: "4.200", struck: true },
    ],
  },
  after: {
    title: "Con el Sistema de Ventas",
    image: {
      name: "cliente-cuenta",
      width: 1704,
      height: 1074,
      alt: "Cuenta corriente de una clienta con su saldo, su límite y los comprobantes pendientes",
    },
    detail: { src: "/capturas/detalle-saldo.webp", width: 310, height: 132 },
  },
  solutions: [
    { title: "Se anota al vender", text: "Elegís el cliente, cobrás con «Cuenta corriente» y la deuda queda cargada en el momento." },
    { title: "Ves quién debe y desde cuándo", text: "Cada cliente tiene su saldo, su límite y la deuda separada en 30, 60 y 90 días." },
    { title: "Cobrás una parte y sale el recibo", text: "El pago descuenta primero lo más viejo y el cliente se lleva su comprobante." },
  ],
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
      { problem: "Vendés todo el mes y no sabés cuánto ganaste", solution: "El resumen compara ventas, compras y ganancia estimada con el período anterior.", full: true },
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
  { q: "¿Lo puedo usar en el celular?", a: "No, es un programa para PC con Windows. Desde el celular podés mandarte el enlace y descargarlo después en la computadora." },
];
