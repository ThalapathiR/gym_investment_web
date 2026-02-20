import { RevealSection } from "@/hooks/useScrollReveal";
import { Wind, Snowflake, Ghost, Heart, Hand, Zap, Brain, Waves, Activity, Sparkles, Stethoscope, Apple, Thermometer } from "lucide-react";

const UniqueConceptSection = () => {
  const services = [
    { name: "Steam Bath", icon: Wind },
    { name: "Ice Bath", icon: Snowflake },
    { name: "Massage Chairs", icon: Ghost },
    { name: "Couples Therapy", icon: Heart },
    { name: "Full Body Massage", icon: Hand },
    { name: "Acupressure", icon: Zap },
    { name: "Acupuncture", icon: Brain },
    { name: "Varma Healing", icon: Waves },
    { name: "Foot Reflexology", icon: Activity },
    { name: "Full Spa", icon: Sparkles },
    { name: "Nutrition Experts", icon: Apple },
    { name: "Physiotherapists", icon: Stethoscope },
    { name: "Medical Clinic", icon: Thermometer },
  ];
  return (
    <section id="unique-concept" className="section-padding bg-card" aria-labelledby="concept-heading">
      <div className="container-max mx-auto text-center">
        <RevealSection direction="up">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block font-semibold">
            The Unique Concept
          </span>
          <h2 id="concept-heading" className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-8 max-w-4xl mx-auto">
            EVERY WELLNESS SERVICE <span className="text-primary">UNDER ONE ROOF</span>
          </h2>
        </RevealSection>

        <RevealSection direction="up" delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-20">
            {services.map((service, i) => (
              <RevealSection key={service.name} direction="scale" delay={i * 50}>
                <div className="card-glass rounded-xl p-4 flex flex-col items-center gap-3 group hover:border-primary/50 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-foreground/70 group-hover:text-primary transition-colors">{service.name}</span>
                </div>
              </RevealSection>
            ))}
          </div>
        </RevealSection>

        <RevealSection direction="up" delay={250}>
          <div className="relative p-8 rounded-3xl bg-primary/5 border border-primary/20 backdrop-blur-sm max-w-3xl mx-auto mb-16 group overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-colors" />
            <p className="relative z-10 text-xl md:text-2xl text-foreground font-display max-w-2xl mx-auto leading-relaxed">
              No single land-based fitness centre in India currently offers this complete stack of wellness services. <span className="text-primary glow-text tracking-tight block mt-2 text-3xl">THIS IS THE COMPETITIVE MOAT.</span>
            </p>
          </div>
        </RevealSection>

        {/* Divider stat */}
        <RevealSection direction="scale" delay={350}>
          <div className="inline-flex items-center gap-6 px-8 py-4 neon-border">
            <div className="text-center">
              <p className="font-display text-2xl text-primary">15+</p>
              <p className="text-xs text-foreground/50 font-body uppercase">Wellness Services</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="font-display text-2xl text-foreground">All-in-One</p>
              <p className="text-xs text-foreground/50 font-body uppercase">Destination</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="font-display text-2xl text-primary">First</p>
              <p className="text-xs text-foreground/50 font-body uppercase">In India</p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default UniqueConceptSection;
