import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { screens } from "../data/content";
import FullTag from "./FullTag";
import Screenshot from "./Screenshot";

function Screens() {
  const dialog = useRef(null);
  const track = useRef(null);
  const [current, setCurrent] = useState(null);

  const open = (screen) => {
    setCurrent(screen);
    dialog.current.showModal();
  };
  const move = (direction) => {
    const step = track.current.firstElementChild.offsetWidth + 20;
    track.current.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section id="pantallas" className="band">
      <div className="container section-head">
        <div>
          <h2>Así se ve</h2>
          <p className="lead">Capturas del sistema con datos de ejemplo. Tocá una para agrandarla.</p>
        </div>
        <div className="arrows">
          <button type="button" aria-label="Pantallas anteriores" onClick={() => move(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="Pantallas siguientes" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </div>

      <ul className="track" ref={track}>
        {screens.map((screen) => (
          <li key={screen.name}>
            <button type="button" onClick={() => open(screen)} aria-label={`Agrandar ${screen.title}`}>
              <Screenshot image={screen} sizes="(min-width: 700px) 560px, 84vw" />
            </button>
            <h3>{screen.title} {screen.full && <FullTag />}</h3>
            <p>{screen.text}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current?.title}
        onClose={() => setCurrent(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <div className="lightbox-bar">
          <strong>{current?.title}</strong>
          <button type="button" aria-label="Cerrar" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <div className="lightbox-body" tabIndex={0}>
          {current && (
            <img src={`/capturas/${current.name}.webp`} width={current.width} height={current.height} alt={`Pantalla ${current.title}`} />
          )}
        </div>
      </dialog>
    </section>
  );
}

export default Screens;
