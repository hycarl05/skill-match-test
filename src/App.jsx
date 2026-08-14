import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PersonaSection from "./components/PersonaSection";
import CareerJourney from "./components/CareerJourney";
import HowItWorksSection from "./components/HowItWorksSection";
import CareerExplorerSection from "./components/CareerExplorerSection";
import TrainingMatchSection from "./components/TrainingMatchSection";
import CompanySection from "./components/CompanySection";
import ProviderTrainerSection from "./components/ProviderTrainerSection";
import SkillMatchIntelligenceSection from "./components/SkillMatchIntelligenceSection";
import OutcomesSection from "./components/OutcomesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <HeroSection />
        <PersonaSection />
        <CareerJourney />
        <HowItWorksSection />
        <CareerExplorerSection />
        <TrainingMatchSection />
        <CompanySection />
        <ProviderTrainerSection />
        <SkillMatchIntelligenceSection />
        <OutcomesSection />
        <TestimonialsSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
