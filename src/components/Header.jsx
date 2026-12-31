import { nav } from "../data/content";
import DownloadButton from "./DownloadButton";

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/#inicio" className="brand">
          <img src="/logo-disoft.svg" alt="DISOFT, ir al inicio" width="144" height="72" />
        </a>
        <nav className="navigation" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <DownloadButton className="button button-primary button-small" label="Descargar" shareLabel="Mandar a mi PC" />
      </div>
    </header>
  );
}

export default Header;
