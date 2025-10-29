import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { servicesData } from "@/data/servicesData";
import { useServiceModal } from "@/contexts/ServiceModalContext";

const Services = () => {
  const { selectedService, setSelectedService } = useServiceModal();

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive facility management solutions designed to meet all your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up border-border cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedService(index)}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <CardTitle className="text-xl text-foreground group-hover:text-accent transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Service Details Dialog */}
      <Dialog open={selectedService !== null} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-card">
          {selectedService !== null && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    {(() => {
                      const Icon = servicesData[selectedService].icon;
                      return <Icon className="w-6 h-6 text-accent" />;
                    })()}
                  </div>
                  {servicesData[selectedService].title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="relative w-full h-64 rounded-lg overflow-hidden">
                  <img 
                    src={servicesData[selectedService].image} 
                    alt={servicesData[selectedService].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    What We Provide
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {servicesData[selectedService].description}
                  </p>
                  
                  <h4 className="text-lg font-semibold text-foreground mb-3">
                    Service Details
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {servicesData[selectedService].details.map((detail, idx) => (
                      <li 
                        key={idx} 
                        className="flex items-start gap-2 text-muted-foreground"
                      >
                        <span className="text-accent mt-1 flex-shrink-0">✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Services;
