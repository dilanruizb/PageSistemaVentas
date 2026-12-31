import { problemGroups } from "../data/content";
import FullTag from "./FullTag";

function Problems() {
  return (
    <section id="otros-problemas" className="section container">
      <h2>También resuelve esto</h2>
      <div className="groups">
        {problemGroups.map((group) => (
          <section key={group.id} className="group">
            <h3>{group.title}</h3>
            <dl>
              {group.items.map((item) => (
                <div key={item.problem}>
                  <dt>{item.problem}</dt>
                  <dd>
                    {item.solution} {item.full && <FullTag />}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  );
}

export default Problems;
