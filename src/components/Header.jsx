import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../data/content";
import DownloadButton from "./DownloadButton";

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <a href="#contenido" className="skip-link">Ir al contenido</a>
      <div className="container header-inner">
        <a href="/#inicio" className="brand">
          <img src="/logo-disoft.svg" alt="DISOFT, ir al inicio" width="144" height="72" />
        </a>
        <nav id="menu" className={`navigation ${open ? "is-open" : ""}`} aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <DownloadButton className="button button-primary button-small" label="Descargar" shareLabel="Mandar a mi PC" />
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Cerrar el menú" : "Abrir el menú"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
