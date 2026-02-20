import { Button } from "@/components/ui/button";
import EditableImage from "@/components/EditableImage";
import { useState, useEffect } from "react";
import { imageStore } from "@/lib/imageStore";
import heroBackground from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [bgImage, setBgImage] = useState(heroBackground);

  useEffect(() => {
    const heroImages = imageStore.getImagesByCategory('hero');
    if (heroImages.length > 0) {
      setBgImage(heroImages[heroImages.length - 1].url);
    }
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden texture-grain"
      aria-label="Hero section"
    >
      {/* Background Image with Parallax-like feel */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <EditableImage
          src={bgImage}
          alt="Premium fitness and wellness centre"
          className="w-full h-full object-cover grayscale opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-primary/10" />
      </div>

      {/* Modern overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background pointer-events-none z-10" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-10" />

      {/* Decorative Elements */}
      <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[30%] h-[30%] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-30 container-max mx-auto px-4 md:px-8 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-primary/40 bg-primary/8 mb-8 animate-fade-in pointer-events-auto backdrop-blur-md rounded-lg">
            <span className="w-2 h-2 bg-primary animate-pulse-glow" />
            <span className="text-xs font-body uppercase tracking-[0.3em] text-primary font-semibold">
              Confidential — Investor Pitch Deck
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              {/* Tagline */}
              <p className="text-sm md:text-base font-body uppercase tracking-[0.4em] text-muted-foreground mb-4 animate-fade-in-up">
                FITNESS · WELLNESS · TRANSFORMATION
              </p>

              {/* Main Heading */}
              <h1 className="font-display leading-none mb-8 animate-fade-in-up delay-100">
                <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] text-foreground">INVESTOR</span>
                <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-[9rem]">
                  <span className="text-primary uppercase">PITCH</span>
                  <span className="text-foreground uppercase"> DECK</span>
                </span>
              </h1>

              {/* Subheading */}
              <div className="border-l-4 border-primary pl-6 mb-10 animate-fade-in-up delay-200">
                <p className="text-lg md:text-xl text-foreground font-body font-semibold mb-1">
                  India's First Complete Wellness Experience — On Land.
                </p>
                <p className="text-sm text-muted-foreground font-body max-w-xl">
                  A revolutionary Gym, Fitness & Wellness centre delivering every luxury wellness service — accessible to everyone, every day.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-6 mt-12 animate-fade-in-up delay-200">
                <Button variant="default" className="h-16 px-10 rounded-full text-lg font-bold hover:scale-105 transition-all duration-300"
                  onClick={() => scrollToSection('executive-summary')}
                  style={{ boxShadow: 'var(--shadow-neon)' }}>
                  View Pitch Deck
                </Button>
                <Button variant="heroOutline" size="xl" onClick={() => scrollToSection('why-invest')}>
                  Why Invest →
                </Button>
              </div>
            </div>

            {/* Side Stats */}
            <div className="hidden lg:block lg:col-span-4 space-y-6 animate-fade-in-up delay-300">
              {[
                { value: "$5.6T", label: "Global Wellness Industry" },
                { value: "$30B", label: "India Market by 2030" },
                { value: "10+", label: "Revenue Streams" },
                { value: "1ST", label: "Of Its Kind in India" },
              ].map((stat) => (
                <div key={stat.label} className="card-glass p-6 text-left rounded-2xl group cursor-default">
                  <p className="font-display text-4xl text-primary mb-1 group-hover:scale-110 transition-transform origin-left">{stat.value}</p>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-[0.2em] font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar stats for mobile/extra details */}
      <div className="absolute bottom-0 left-0 w-full z-30 bg-background/50 backdrop-blur-md border-t border-white/5 py-6 hidden md:block">
        <div className="container-max mx-auto px-8 flex justify-between items-center opacity-60">
          {["ELITE GEAR", "LAND-BASED WELLNESS", "CLINICAL PRECISION", "COMMUNITY DRIVEN"].map(item => (
            <span key={item} className="text-[10px] font-body font-bold tracking-[0.4em] uppercase">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
