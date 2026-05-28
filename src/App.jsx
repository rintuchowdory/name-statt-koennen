import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CVComparison from "./components/CVComparison";
import StatsSection from "./components/StatsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <CVComparison />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
