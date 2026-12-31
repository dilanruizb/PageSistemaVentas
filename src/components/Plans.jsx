import { Check, Plus } from "lucide-react";
import { mobileDownload, plans } from "../data/content";
import useDevice from "../hooks/useDevice";
import DownloadButton from "./DownloadButton";
import WhatsAppButton from "./WhatsAppButton";

function Plan({ plan, icon: Icon, className = "", children }) {
  return (
    <div className={`plan ${className}`}>
      <h3>{plan.title}</h3>
      <p className="plan-lead">{plan.lead}</p>
      <p>{plan.text}</p>
      <ul>
        {plan.items.map((item) => (
          <li key={item}><Icon size={20} aria-hidden="true" />{item}</li>
        ))}
      </ul>
      {children}
    </div>
  );
}

function Plans() {
  const isMobile = useDevice() === "movil";

  return (
    <section id="demo" className="section container">
      <h2>Qué trae la demo y qué suma la licencia</h2>
      <div className="plans">
        <Plan plan={plans.demo} icon={Check}>
          {isMobile ? <p className="small muted">{mobileDownload.short}</p> : <DownloadButton />}
        </Plan>
        <Plan plan={plans.license} icon={Plus} className="plan-full">
          <WhatsAppButton message="price">Consultar el precio</WhatsAppButton>
        </Plan>
      </div>
      <p className="lead">{plans.note}</p>
    </section>
  );
}

export default Plans;
