import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Al cambiar de ruta: si hay #ancla, baja hasta esa sección; si no, abre arriba del todo.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Esperamos un frame para que la sección exista en el DOM.
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
      });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default ScrollManager;
