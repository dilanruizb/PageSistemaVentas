import { mainProblem } from "../data/content";
import FullTag from "./FullTag";
import Screenshot from "./Screenshot";

function MainProblem() {
  const { title, text, before, after, solutions, note, provisional } = mainProblem;

  return (
    <section id="problema" className="band-dark">
      <div className="container">
        {/* Sólo se ve con `npm run dev`. */}
        {import.meta.env.DEV && provisional && (
          <p className="dev-note">Problema provisorio: falta decidirlo (src/data/content.js)</p>
        )}
        <h2 className="big">{title}</h2>
        <p className="lead">{text}</p>

        <div className="compare">
          <div>
            <h3>{before.title}</h3>
            <ul className="notebook">
              {before.lines.map((line) => (
                <li key={line.text} className={line.struck ? "struck" : ""}>
                  <span>{line.text}</span>
                  <span>{line.amount}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{after.title} {after.full && <FullTag />}</h3>
            <div className="zoomed">
              <Screenshot image={after.image} />
              <img {...after.detail} alt="" loading="lazy" className="zoom-detail zoom-right" />
            </div>
          </div>
        </div>

        <ul className="solutions">
          {solutions.map((item) => (
            <li key={item.title}>
              <h3>{item.title} {item.full && <FullTag />}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="lead">{note}</p>
      </div>
    </section>
  );
}

export default MainProblem;
