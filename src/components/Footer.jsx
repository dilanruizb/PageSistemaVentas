import { FaInstagram } from "react-icons/fa";
import { contact, legal, nav, site } from "../data/content";
import WhatsAppButton from "./WhatsAppButton";

function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="container footer-main">
        <img src="/logo-disoft-redondo.svg" alt="DISOFT" width="150" height="150" loading="lazy" />
        <div>
          <h2>¿Tenés una duda? Escribime</h2>
          <p className="lead">Contame qué comercio tenés y vemos si el sistema te sirve.</p>
          <div className="button-row">
            <WhatsAppButton>WhatsApp {contact.whatsappLabel}</WhatsAppButton>
            <a href={contact.instagramUrl} target="_blank" rel="noreferrer" className="button button-outline">
              <FaInstagram size={20} aria-hidden="true" />
              {contact.instagramLabel}
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <nav aria-label="Pie de página">
          {nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <nav aria-label="Información legal">
          {legal.nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <span>© {new Date().getFullYear()} {site.brand}</span>
      </div>
    </footer>
  );
}

export default Footer;
