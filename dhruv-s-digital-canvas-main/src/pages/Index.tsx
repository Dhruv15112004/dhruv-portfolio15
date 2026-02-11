import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import ContentCreator from "@/components/ContentCreator";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StarField from "@/components/StarField";
import CursorGlow from "@/components/CursorGlow";

const Index = () => (
  <div className="min-h-screen bg-background relative">
    <StarField />
    <CursorGlow />
    <div className="relative z-10">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <ContentCreator />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  </div>
);

export default Index;
