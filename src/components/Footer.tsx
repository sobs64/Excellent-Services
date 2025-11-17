import logo from "@/assets/es-logo.png";
import { useServiceModal } from "@/contexts/ServiceModalContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { openServiceModal } = useServiceModal();

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" },
  ];

  const services = [
    "Security Services",
    "Housekeeping",
    "Electrical & Plumbing",
    "Landscaping",
    "Pool Operations",
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img src={logo} alt="ES Logo" className="h-12 w-12 object-contain bg-background rounded-lg p-1" />
              <span className="text-lg font-bold">Excellent Security</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Your trusted partner in comprehensive security and facility management solutions. ISO 9001:2015 certified excellence delivered 24/7.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => openServiceModal(service)}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>+91 91418 86406</li>
              <li>excellentserviceat2022@gmail.com</li>
              <li>
                o.5/A, 1st floor, Bhoopasandra Main road, 
                <br />
                Bengaluru, Karnataka-560094.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/80 text-sm">
              © {currentYear} Excellent Security & Facility Management. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <button className="text-primary-foreground/80 hover:text-accent transition-colors">
                Privacy Policy
              </button>
              <button className="text-primary-foreground/80 hover:text-accent transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
