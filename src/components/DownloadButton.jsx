import { Download } from "lucide-react";
import useDevice from "../hooks/useDevice";
import useInstaller from "../hooks/useInstaller";
import ShareLink from "./ShareLink";

function InstallerLink({ className, label }) {
  const { url } = useInstaller();
  return (
    <a href={url} className={className}>
      <Download size={20} aria-hidden="true" />
      {label}
    </a>
  );
}

// Windows: descarga el instalador. Mac o Linux: manda el enlace a otra PC.
// Celular: no aparece, porque el programa no funciona ahí.
function DownloadButton({ className = "button button-primary", label = "Descargar la demo", shareLabel = "Mandar el enlace a mi PC" }) {
  const device = useDevice();
  if (device === "movil") return null;
  if (device === "windows") return <InstallerLink className={className} label={label} />;
  return <ShareLink className={className} label={shareLabel} />;
}

export default DownloadButton;
