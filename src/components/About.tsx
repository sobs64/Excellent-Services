import { CheckCircle } from "lucide-react";
import aboutImage from "@/assets/about-team.jpg";

const About = () => {
  const values = [
    "15+ years of industry expertise",
    "Trained & verified personnel",
    "24/7 dedicated support",
    "Cutting-edge technology solutions",
  ];

  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={aboutImage}
                alt="Professional facility management team"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-xl max-w-xs">
              <p className="text-4xl font-bold mb-1">15+</p>
              <p className="text-sm font-medium">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Excellent Security & <br />
              <span className="text-accent">Facility Management</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We provide comprehensive facility management and security solutions that ensure your premises are safe, clean, and operating at peak efficiency. Our ISO 9001:2015 certification and commitment to quality have made us a trusted leader in the industry.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              With a team of trained professionals and cutting-edge technology, Excellent Security & Facility Management delivers reliable services tailored to meet your unique needs. From security to housekeeping, from maintenance to training—we've got you covered.
            </p>

            {/* Value Propositions */}
            <div className="space-y-4">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-foreground font-medium text-lg">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
