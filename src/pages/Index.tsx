import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import UniqueConceptSection from "@/components/UniqueConceptSection";
import WellnessServicesSection from "@/components/WellnessServicesSection";
import FitnessServicesSection from "@/components/FitnessServicesSection";
import OperationsSection from "@/components/OperationsSection";
import CoachingSection from "@/components/CoachingSection";
import MarketOutreachSection from "@/components/MarketOutreachSection";
import EngagementSection from "@/components/EngagementSection";
import RevenueSection from "@/components/RevenueSection";
import VisionSection from "@/components/VisionSection";
import WhyInvestSection from "@/components/WhyInvestSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ExecutiveSummary />
      <UniqueConceptSection />
      <WellnessServicesSection />
      <FitnessServicesSection />
      <OperationsSection />
      <CoachingSection />
      <MarketOutreachSection />
      <EngagementSection />
      <RevenueSection />
      <VisionSection />
      <WhyInvestSection />
      <Footer />
    </main>
  );
};

export default Index;
