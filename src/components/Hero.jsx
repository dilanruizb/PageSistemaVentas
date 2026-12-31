import { hero, mobileDownload } from "../data/content";
import useDevice from "../hooks/useDevice";
import DownloadButton from "./DownloadButton";
import Screenshot from "./Screenshot";
import WhatsAppButton from "./WhatsAppButton";

function Hero() {
  const isMobile = useDevice() === "movil";

  return (
    <section id="inicio" className="hero container">
      <div className="hero-content">
        <h1>{hero.title}</h1>
        <p className="lead">{hero.text}</p>
        <div className="button-row">
          <DownloadButton />
          <WhatsAppButton>Consultar por WhatsApp</WhatsAppButton>
        </div>
        {isMobile && <p className="small muted">{mobileDownload.short}</p>}
        <ul className="facts">
          {hero.facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
      </div>
      <div className="zoomed">
        <Screenshot image={hero.image} eager />
        <img {...hero.detail} alt="" className="zoom-detail zoom-right" />
      </div>
    </section>
  );
}

export default Hero;
