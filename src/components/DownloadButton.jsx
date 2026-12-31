import { useState } from "react";
import { Download, Share2 } from "lucide-react";
import { site } from "../data/content";
import useInstaller from "../hooks/useInstaller";
import { isWindows } from "../utils/links";

// En una PC con Windows descarga el instalador. En otro equipo no serviría de nada,
// así que ofrece mandarse el enlace para abrirlo después en la PC.
function DownloadButton({ className = "button button-primary", label = "Descargar la demo", shareLabel = "Mandar el enlace a mi PC" }) {
  const { url } = useInstaller();
  const [status, setStatus] = useState("");

  if (isWindows) {
    return (
      <a href={url} className={className}>
        <Download size={20} aria-hidden="true" />
        {label}
      </a>
    );
  }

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
      <span aria-live="polite">{status || shareLabel}</span>
    </button>
  );
}

export default DownloadButton;
