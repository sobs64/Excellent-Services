import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { ServiceModalProvider } from "@/contexts/ServiceModalContext";

const Index = () => {
  return (
    <ServiceModalProvider>
      <div className="min-h-screen">
        <Header />
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Contact />
        <Footer />
        <FloatingActions />
      </div>
    </ServiceModalProvider>
  );
};

export default Index;
