import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/es-logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "why-us", label: "Why Choose Us" },
    { id: "testimonials", label: "Testimonials" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-md" 
          : "bg-gradient-to-b from-black/40 via-black/20 to-transparent backdrop-blur-sm"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={logo} alt="ES Logo" className="h-12 w-12 object-contain drop-shadow-lg" />
            <div className="hidden sm:block">
              <span className={`text-base md:text-lg font-bold transition-colors ${
                isScrolled ? "text-foreground" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              }`}>
                Excellent Security &
              </span>
              <br />
              <span className={`text-sm md:text-base font-semibold transition-colors ${
                isScrolled ? "text-foreground" : "text-white/95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              }`}>
                Facility Management
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-semibold transition-all ${
                  isScrolled 
                    ? "text-foreground hover:text-accent" 
                    : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] hover:text-accent hover:scale-105"
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button variant="hero" onClick={() => scrollToSection("contact")}>
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden transition-colors ${
              isScrolled ? "text-foreground" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={`md:hidden mt-4 pb-4 animate-fade-in rounded-lg ${
            isScrolled ? "bg-card/95" : "bg-black/60 backdrop-blur-md"
          } px-4`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left py-3 text-sm font-semibold transition-colors ${
                  isScrolled 
                    ? "text-foreground hover:text-accent" 
                    : "text-white hover:text-accent"
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button
              variant="hero"
              className="w-full mt-4"
              onClick={() => scrollToSection("contact")}
            >
              Get Started
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
