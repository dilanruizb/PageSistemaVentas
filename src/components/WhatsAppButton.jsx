import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "../utils/links";

// `message` es una clave de contact.messages en src/data/content.js
function WhatsAppButton({ message = "general", className = "button button-whatsapp", children }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={className}>
      <FaWhatsapp size={20} aria-hidden="true" />
      {children}
    </a>
  );
}

export default WhatsAppButton;
