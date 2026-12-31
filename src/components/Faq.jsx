import { faqs } from "../data/content";
import WhatsAppButton from "./WhatsAppButton";

function Faq() {
  return (
    <section id="preguntas" className="section container faq">
      <h2>Preguntas frecuentes</h2>
      <div>
        {faqs.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
            {item.whatsapp && (
              <WhatsAppButton message={item.whatsapp} className="text-link">Consultar por WhatsApp</WhatsAppButton>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}

export default Faq;
