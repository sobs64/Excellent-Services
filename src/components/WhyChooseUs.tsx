import { Award, Clock, Shield, Headphones, UserCheck, Languages } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "Proven Expertise",
      description: "15+ years of industry experience delivering exceptional results",
    },
    {
      icon: Shield,
      title: "Commitment to Quality",
      description: "Rigorous quality standards and continuous improvement processes",
    },
    {
      icon: Clock,
      title: "Technology-Driven Approach",
      description: "Leveraging modern tools and systems for efficient service delivery",
    },
    {
      icon: Headphones,
      title: "24/7 Reliability",
      description: "Round-the-clock support and emergency response services",
    },
    {
      icon: UserCheck,
      title: "Trained & Verified Personnel",
      description: "All staff undergo thorough background checks and professional training",
    },
    {
      icon: Languages,
      title: "Language & Literacy Support",
      description: "Multilingual team ensuring clear communication with all stakeholders",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why <span className="text-accent">Choose Us?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We combine experience, technology, and dedication to deliver unmatched service quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-slide-up border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <reason.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
