import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "SecureFacility has transformed our operations. Their security team is professional and their housekeeping services are impeccable. We couldn't be happier with their service.",
      name: "Rajesh Kumar",
      role: "Facility Manager, Tech Park",
      initials: "RK",
    },
    {
      quote:
        "The maintenance team is always prompt and efficient. Their electrical and plumbing services have saved us countless hours and costs. Highly recommended!",
      name: "Priya Sharma",
      role: "Property Director, Commercial Complex",
      initials: "PS",
    },
    {
      quote:
        "From landscaping to pool maintenance, every service is delivered with excellence. Their trained personnel and 24/7 support give us complete peace of mind.",
      name: "Mohammed Ali",
      role: "General Manager, Luxury Resort",
      initials: "MA",
    },
    {
      quote:
        "Their training programs have significantly improved our staff efficiency. The attention to detail and commitment to quality is truly remarkable.",
      name: "Anita Desai",
      role: "HR Director, Manufacturing Unit",
      initials: "AD",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-secondary/30 via-background to-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider bg-accent/10 px-4 py-2 rounded-full">
              Success Stories
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Client <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear what our satisfied clients have to say about our services
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 5000,
            }),
          ]}
          className="max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:border-accent/20 hover:shadow-2xl transition-all duration-500 group overflow-hidden relative">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <CardContent className="p-8 md:p-12 relative">
                      {/* Quote icon with gradient background */}
                      <div className="mb-6 relative">
                        <div className="absolute -left-2 -top-2 w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-xl" />
                        <Quote className="w-14 h-14 text-accent relative z-10 drop-shadow-sm" />
                      </div>
                      
                      <p className="text-foreground text-xl md:text-2xl mb-10 leading-relaxed font-light relative">
                        <span className="text-accent text-4xl absolute -left-2 -top-4 opacity-20">"</span>
                        {testimonial.quote}
                        <span className="text-accent text-4xl opacity-20">"</span>
                      </p>
                      
                      <div className="flex items-center space-x-5 pt-6 border-t border-border/50">
                        {/* Avatar with gradient */}
                        <div className="relative group/avatar">
                          <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent/80 to-primary rounded-full blur-md opacity-70 group-hover/avatar:opacity-100 transition-opacity" />
                          <div className="relative w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center shadow-lg ring-4 ring-background">
                            <span className="text-accent-foreground font-bold text-lg">
                              {testimonial.initials}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <p className="font-bold text-foreground text-lg mb-1">
                            {testimonial.name}
                          </p>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {testimonial.role}
                          </p>
                        </div>
                        
                        {/* Star rating decoration */}
                        <div className="hidden md:flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className="w-5 h-5 fill-accent"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 hover:bg-accent hover:text-accent-foreground hover:border-accent shadow-lg" />
          <CarouselNext className="hidden md:flex -right-12 hover:bg-accent hover:text-accent-foreground hover:border-accent shadow-lg" />
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
