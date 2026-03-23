import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import RiskEngine from "./components/RiskEngine";
import Pipeline from "./components/Pipeline";
import Comparables from "./components/Comparables";
import RedFlags from "./components/RedFlags";
import Integrations from "./components/Integrations";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navigation />
      <Hero />
      <RiskEngine />
      <Pipeline />
      <Comparables />
      <RedFlags />
      <Integrations />
      <Waitlist />
      <Footer />
    </main>
  );
}
