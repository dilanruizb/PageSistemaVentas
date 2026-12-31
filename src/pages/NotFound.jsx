import { useEffect } from "react";
import { site } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";

function NotFound() {
  usePageTitle(`Página no encontrada | ${site.brand}`);

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.append(meta);
    return () => meta.remove();
  }, []);

  return (
    <main id="contenido" tabIndex={-1} className="container section">
      <h1>Esta página no existe</h1>
      <p className="lead">Puede que el enlace esté mal escrito.</p>
      <a href="/" className="button button-primary">Ir al inicio</a>
    </main>
  );
}

export default NotFound;
