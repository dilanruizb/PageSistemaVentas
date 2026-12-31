import { contact, legal } from "../data/content";
import WhatsAppButton from "../components/WhatsAppButton";
import usePageTitle from "../hooks/usePageTitle";

// Términos, privacidad, cookies y arrepentimiento: todas usan `legal.pages` de content.js.
function Legal({ page }) {
  usePageTitle(page.title);
  const { name, taxId, address } = legal.owner;

  return (
    <main id="contenido" tabIndex={-1} className="container section legal">
      <h1>{page.heading}</h1>
      <p className="lead">{page.intro}</p>

      {page.sections.map((section) => (
        <section key={section.title} id={section.id}>
          <h2>{section.title}</h2>
          {section.text?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.items && (
            <ul>
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          {section.links?.map((link) => (
            <p key={link.href}>
              <a href={link.href} {...(link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{link.label}</a>
            </p>
          ))}
          {section.whatsapp && (
            <WhatsAppButton message={section.whatsapp.message}>{section.whatsapp.label}</WhatsAppButton>
          )}
        </section>
      ))}

      <section>
        <h2>Quién responde</h2>
        <p>
          {[name || "DISOFT", taxId && `CUIT ${taxId}`, address].filter(Boolean).join(", ")}. Consultas y reclamos por
          WhatsApp al {contact.whatsappLabel}.
        </p>
      </section>
      <p className="small">Última actualización: {legal.updated}.</p>
    </main>
  );
}

export default Legal;
