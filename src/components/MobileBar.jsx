import WhatsAppButton from "./WhatsAppButton";

// WhatsApp siempre a mano: barra fija abajo en el celular, botón en la esquina en la PC.
function MobileBar() {
  return (
    <div className="mobile-bar">
      <WhatsAppButton>
        <span className="only-small">Consultar por WhatsApp</span>
        <span className="only-large">WhatsApp</span>
      </WhatsAppButton>
    </div>
  );
}

export default MobileBar;
