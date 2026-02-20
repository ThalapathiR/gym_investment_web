import { Droplets, Hand, Leaf, Sparkles, Wind, Snowflake, Cloud, Ghost, Zap, Heart, Brain, Activity, Waves, Thermometer } from "lucide-react";
import sectionImg from "@/assets/section-wellness.jpg";
import thermalImg from "@/assets/wellness-thermal.jpg";
import recoveryImg from "@/assets/wellness-recovery.jpg";
import holisticImg from "@/assets/wellness-holistic.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const WellnessServicesSection = () => {
  const categories = [
    {
      icon: Droplets,
      title: "Thermal & Hydrotherapy",
      color: "tertiary" as const,
      image: thermalImg,
      services: [
        { name: "Steam Bath", desc: "Traditional steam therapy to open pores, detoxify skin, improve circulation, and aid muscle recovery", icon: Wind },
        { name: "Ice Bath", desc: "Cold immersion therapy for rapid muscle recovery, inflammation reduction, and mental resilience", icon: Snowflake },
      ],
    },
    {
      icon: Hand,
      title: "Body & Recovery Therapies",
      color: "secondary" as const,
      image: recoveryImg,
      services: [
        { name: "Massage Chair", desc: "State-of-the-art automated massage chairs offering full-body relief", icon: Ghost },
        { name: "Couples Therapy", desc: "Dedicated rooms offering synchronised therapeutic massage and relaxation", icon: Heart },
        { name: "Full Body Massage", desc: "Professional therapeutic massage by certified therapists — Swedish, deep tissue, sports", icon: Hand },
      ],
    },
    {
      icon: Leaf,
      title: "Traditional & Holistic Healing",
      color: "primary" as const,
      image: holisticImg,
      services: [
        { name: "Reflexology", desc: "Targeted pressure on feet to stimulate organs and improve circulation", icon: Activity },
        { name: "Acupressure", desc: "Non-invasive pressure point therapy that activates healing response", icon: Zap },
        { name: "Acupuncture", desc: "Certified acupuncture therapy for pain management and stress reduction", icon: Brain },
        { name: "Varma Therapy", desc: "Ancient South Indian Varma healing targeting vital energy points", icon: Waves },
      ],
    },
    {
      icon: Sparkles,
      title: "Premium Spa Experience",
      color: "secondary" as const,
      image: spaImg,
      services: [
        { name: "Full Spa", desc: "Comprehensive spa facility including facials, body wraps, and luxury treatments", icon: Sparkles },
      ],
    },
  ];

  const getColorClasses = (color: "primary" | "secondary" | "tertiary") => {
    const map = {
      primary: { bg: "bg-primary/20", text: "text-primary", border: "border-primary/50", glow: "shadow-[0_0_40px_hsl(190_100%_50%/0.2)]" },
      secondary: { bg: "bg-white/10", text: "text-foreground", border: "border-white/20", glow: "shadow-[0_0_40px_rgba(255,255,255,0.1)]" },
      tertiary: { bg: "bg-primary/10", text: "text-primary", border: "border-primary/40", glow: "shadow-[0_0_40px_hsl(190_100%_50%/0.15)]" },
    };
    return map[color];
  };

  return (
    <section id="wellness-services" className="section-padding bg-background relative overflow-hidden texture-grain" aria-labelledby="wellness-heading">
      {/* Decorative Glow */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Banner Image */}
      <RevealSection direction="up">
        <div className="relative w-full h-80 md:h-[30rem] mb-24 overflow-hidden rounded-[2rem] container-max mx-auto border border-white/5">
          <img src={sectionImg} alt="Luxury spa and wellness area" className="w-full h-full object-cover grayscale opacity-60" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />
          <div className="absolute inset-0 flex items-center px-10 md:px-16">
            <div className="max-w-2xl">
              <span className="text-xs font-body uppercase tracking-[0.3em] text-primary font-semibold mb-3 block">Wellness Services</span>
              <h2 id="wellness-heading" className="font-display text-4xl md:text-6xl text-foreground leading-tight">
                COMPLETE WELLNESS <span className="text-primary">STACK</span>
              </h2>
              <p className="text-foreground/70 font-body mt-2 text-sm max-w-sm">Every premium wellness service — under one roof, accessible every day.</p>
            </div>
          </div>
          <div className="absolute top-10 right-10 w-24 h-24 border-t-2 border-r-2 border-primary/40 rounded-tr-3xl" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        <div className="space-y-20">
          {categories.map((cat, catIndex) => {
            const colors = getColorClasses(cat.color);
            return (
              <RevealSection key={cat.title} direction={catIndex % 2 === 0 ? "left" : "right"} delay={100}>
                <div>
                  {/* Category Image Banner */}
                  <div className="relative w-full h-64 md:h-96 mb-12 overflow-hidden rounded-3xl group border border-white/5">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    <div className="absolute top-8 left-8 flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center backdrop-blur-md border border-white/10 ${colors.glow}`}>
                        <cat.icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <h3 className="font-display text-4xl md:text-5xl text-foreground drop-shadow-2xl uppercase tracking-tighter">{cat.title}</h3>
                    </div>
                  </div>

                  {/* Services Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cat.services.map((service, sIndex) => (
                      <RevealSection key={service.name} direction="up" delay={sIndex * 100}>
                        <div className={`card-glass rounded-2xl p-8 border border-white/5 transition-all duration-500 group relative overflow-hidden h-full`}>
                          <div className={`absolute top-0 right-0 w-24 h-24 ${colors.bg} blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />

                          <div className="flex items-center gap-4 mb-4">
                            <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                              <service.icon className={`w-6 h-6 ${colors.text}`} />
                            </div>
                            <h4 className="font-display text-xl text-foreground">{service.name}</h4>
                          </div>

                          <p className="text-foreground/60 font-body text-sm leading-relaxed relative z-10">{service.desc}</p>

                          <div className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-transparent via-${cat.color === 'primary' ? 'primary' : 'white'}/40 to-transparent group-hover:w-full transition-all duration-700`} />
                        </div>
                      </RevealSection>
                    ))}
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WellnessServicesSection;
