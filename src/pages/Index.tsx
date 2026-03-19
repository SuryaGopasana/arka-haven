import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonial from "@/components/Testimonial";
import Projects from "@/components/Projects";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Services />
      <Packages />
      <Process />
      <About />
      <Testimonial />
      <Projects />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
