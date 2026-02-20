import { useState } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: gallery1, alt: "Weight room with dumbbells and strength equipment", title: "Weight Room" },
    { src: gallery2, alt: "Athlete doing functional training with ropes", title: "Functional Training" },
    { src: gallery3, alt: "Group fitness class in action", title: "Group Classes" },
    { src: gallery4, alt: "Modern cardio equipment area", title: "Cardio Zone" },
    { src: gallery5, alt: "Boxing and MMA training area", title: "Combat Sports" },
    { src: gallery6, alt: "Yoga and wellness studio", title: "Yoga Studio" },
  ];

  return (
    <section
      id="gallery"
      className="section-padding bg-card"
      aria-labelledby="gallery-heading"
    >
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
            Our Facility
          </span>
          <h2
            id="gallery-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
          >
            WORLD-CLASS <span className="text-gradient-tertiary">EQUIPMENT</span>
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Take a virtual tour of our premium fitness facility featuring the latest equipment and inspiring spaces.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <button
              key={image.title}
              onClick={() => setSelectedImage(image.src)}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              aria-label={`View ${image.title}`}
            >
              <div className={`aspect-square ${index === 0 ? "md:aspect-auto md:h-full" : ""}`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                <span className="font-display text-xl md:text-2xl text-foreground">
                  {image.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button
              className="absolute top-4 right-4 text-foreground hover:text-primary text-4xl font-light"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl animate-scale-in"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
