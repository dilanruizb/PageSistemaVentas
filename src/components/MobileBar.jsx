import DownloadButton from "./DownloadButton";
import WhatsAppButton from "./WhatsAppButton";

// Celular: barra fija abajo con las dos acciones. PC: sólo el botón de WhatsApp en la esquina.
function MobileBar() {
  return (
    <div className="mobile-bar">
      <WhatsAppButton>WhatsApp</WhatsAppButton>
      <DownloadButton label="Descargar" shareLabel="Mandar a mi PC" />
    </div>
  );
}

export default MobileBar;
