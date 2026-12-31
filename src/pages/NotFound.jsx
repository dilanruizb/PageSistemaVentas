import { useEffect } from "react";
import { site } from "../data/content";

function NotFound() {
  useEffect(() => {
    document.title = `Página no encontrada | ${site.brand}`;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.append(meta);
    return () => {
      document.title = site.title;
      meta.remove();
    };
  }, []);

  return (
    <main className="container section">
      <h1>Esta página no existe</h1>
      <p className="lead">Puede que el enlace esté mal escrito.</p>
      <a href="/" className="button button-primary">Ir al inicio</a>
    </main>
  );
}

export default NotFound;
