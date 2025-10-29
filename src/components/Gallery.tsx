const Gallery = () => {
  // Using placeholder images - these would be replaced with real images
  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      alt: "Professional security service",
      title: "Security Services",
    },
    {
      url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
      alt: "Housekeeping and cleaning",
      title: "Housekeeping",
    },
    {
      url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
      alt: "Electrical maintenance",
      title: "Electrical Services",
    },
    {
      url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      alt: "Landscape and gardening",
      title: "Landscaping",
    },
    {
      url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80",
      alt: "Swimming pool maintenance",
      title: "Pool Operations",
    },
    {
      url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
      alt: "Training and development",
      title: "Training Programs",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-accent">Work Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our professional services and facilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in aspect-[4/3]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <h3 className="text-primary-foreground text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
