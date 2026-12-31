import { mobileDownload, steps, windowsNotice } from "../data/content";
import useDevice from "../hooks/useDevice";
import useInstaller from "../hooks/useInstaller";
import DownloadButton from "./DownloadButton";
import ShareLink from "./ShareLink";
import WhatsAppButton from "./WhatsAppButton";

function InstallerInfo({ device }) {
  const { version, sizeMb, url } = useInstaller();
  return (
    <p className="small">
      Versión {version}, {sizeMb} MB. {device === "otro" && <a href={url}>Descargar igual en este equipo</a>}
    </p>
  );
}

function Download() {
  const device = useDevice();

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
          {device === "movil" ? (
            <div>
              <h3>{mobileDownload.title}</h3>
              <p>{mobileDownload.text}</p>
              <ShareLink className="text-link" label={mobileDownload.share} />
            </div>
          ) : (
            <>
              {device === "otro" && <p>El instalador es para PC con Windows. Mandate el enlace y abrilo desde esa computadora.</p>}
              <DownloadButton />
              <InstallerInfo device={device} />
              <p className="small">
                Al descargarlo aceptás los <a href="/terminos">términos y condiciones</a>.
              </p>
            </>
          )}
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
