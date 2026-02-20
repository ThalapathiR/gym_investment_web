import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Michael Chen",
      role: "Software Engineer",
      rating: 5,
      content: "GYM completely transformed my approach to fitness. The trainers are incredibly knowledgeable, and the equipment is top-notch. I've lost 30 pounds and gained more energy than ever!",
      image: null,
    },
    {
      name: "Jessica Martinez",
      role: "Business Owner",
      rating: 5,
      content: "As a busy entrepreneur, I needed a gym that could accommodate my schedule. The 24/7 access and personalized training programs have made it possible to stay fit despite my hectic life.",
      image: null,
    },
    {
      name: "David Thompson",
      role: "Former Athlete",
      rating: 5,
      content: "After my sports career ended, I thought my fitness days were behind me. GYM's coaches helped me rediscover my passion for training and achieve new personal records.",
      image: null,
    },
    {
      name: "Emily Watson",
      role: "Nurse",
      rating: 5,
      content: "The community at GYM is unlike any other. Everyone is so supportive and motivating. It's not just a gym—it's a family that pushes you to be better every day.",
      image: null,
    },
    {
      name: "Robert Kim",
      role: "College Student",
      rating: 5,
      content: "The group classes are incredible! The HIIT sessions are challenging but so rewarding. I've never been in better shape, and I actually look forward to my workouts now.",
      image: null,
    },
    {
      name: "Amanda Foster",
      role: "Marketing Director",
      rating: 5,
      content: "GYM helped me prepare for my first marathon. The trainers created a custom program that balanced strength and endurance training perfectly. Crossed that finish line with confidence!",
      image: null,
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (activeIndex + i) % testimonials.length;
      visible.push({ ...testimonials[index], index });
    }
    return visible;
  };

  return (
    <section
      id="testimonials"
      className="section-padding bg-card"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
            Success Stories
          </span>
          <h2
            id="testimonials-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
          >
            WHAT OUR <span className="text-gradient-primary">MEMBERS</span> SAY
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Real stories from real members who've transformed their lives at GYM.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Desktop Grid / Mobile Carousel */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((testimonial, i) => (
              <article
                key={`${testimonial.name}-${i}`}
                className="card-glass rounded-xl p-8 relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote size={48} className="text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-primary text-primary" aria-hidden="true" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground font-body leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-display text-lg text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Single Card */}
          <div className="md:hidden">
            <article className="card-glass rounded-xl p-8 relative">
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={48} className="text-primary" />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                "{testimonials[activeIndex].content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-display text-lg text-primary">
                    {testimonials[activeIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? "bg-primary w-6" : "bg-muted-foreground/50"
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
