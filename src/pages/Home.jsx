import Hero from "../components/Hero";
import MainProblem from "../components/MainProblem";
import Problems from "../components/Problems";
import Screens from "../components/Screens";
import Plans from "../components/Plans";
import Download from "../components/Download";
import Faq from "../components/Faq";

function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <Hero />
      <MainProblem />
      <Problems />
      <Screens />
      <Plans />
      <Download />
      <Faq />
    </main>
  );
}

export default Home;
