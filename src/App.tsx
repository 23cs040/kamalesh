import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import HomeSection from "@/sections/Home";
import AboutSection from "@/sections/About";
import SkillsSection from "@/sections/Skills";
import ProjectsSection from "@/sections/Projects";
import ExperienceSection from "@/sections/Experience";
import EducationSection from "@/sections/Education";
import CertificationsSection from "@/sections/Certifications";
import ContactSection from "@/sections/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <HomeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
