import { useState } from "react";
import { Share2 } from "lucide-react";
import { site } from "../data/content";

// Manda o copia el enlace de esta página para abrirlo después en la PC.
function ShareLink({ className, label }) {
  const [status, setStatus] = useState("");

  const share = async () => {
    const link = `${window.location.origin}/#descargar`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${site.name} | ${site.brand}`, url: link });
        return;
      }
      await navigator.clipboard.writeText(link);
      setStatus("Enlace copiado");
      setTimeout(() => setStatus(""), 3000);
    } catch (error) {
      // AbortError: la persona cerró el menú de compartir.
      if (error.name !== "AbortError") setStatus("No se pudo copiar");
    }
  };

  return (
    <button type="button" className={className} onClick={share}>
      <Share2 size={20} aria-hidden="true" />
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}

export default ShareLink;
