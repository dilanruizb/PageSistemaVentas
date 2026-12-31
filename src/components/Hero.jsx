import { hero } from "../data/content";
import DownloadButton from "./DownloadButton";
import Screenshot from "./Screenshot";
import WhatsAppButton from "./WhatsAppButton";

function Hero() {
  return (
    <section id="inicio" className="hero container">
      <div className="hero-content">
        <h1>{hero.title}</h1>
        <p className="lead">{hero.text}</p>
        <div className="button-row">
          <DownloadButton />
          <WhatsAppButton>Consultar por WhatsApp</WhatsAppButton>
        </div>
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
