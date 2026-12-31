import { steps, windowsNotice } from "../data/content";
import useInstaller from "../hooks/useInstaller";
import { isWindows } from "../utils/links";
import DownloadButton from "./DownloadButton";
import WhatsAppButton from "./WhatsAppButton";

function Download() {
  const { version, sizeMb, url } = useInstaller();

  return (
    <section id="descargar" className="band-dark">
      <div className="container download">
        <div>
          <h2>Empezá a probarlo hoy</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="download-box">
          {!isWindows && <p>El instalador es para PC con Windows. Mandate el enlace y abrilo desde la computadora.</p>}
          <DownloadButton />
          <p className="small">
            Versión {version}, {sizeMb} MB.{" "}
            {!isWindows && <a href={url}>Descargar igual en este equipo</a>}
          </p>
          <div className="notice">
            <h3>{windowsNotice.title}</h3>
            <p>{windowsNotice.text}</p>
          </div>
          <WhatsAppButton message="install" className="text-link">Necesito ayuda para instalarlo</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

export default Download;
