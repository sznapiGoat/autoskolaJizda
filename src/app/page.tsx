import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import CorePathsSection from "@/components/sections/CorePathsSection";
import JourneySection from "@/components/sections/JourneySection";
import ApproachSection from "@/components/sections/ApproachSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import ReadyToDriveSection from "@/components/sections/ReadyToDriveSection";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <StatsBar />
      <CorePathsSection />
      <JourneySection />
      <ApproachSection />
      <WhyUsSection />
      <TestimonialsSection />
      <ReadyToDriveSection />
    </main>
  );
}
