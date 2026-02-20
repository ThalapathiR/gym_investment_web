import { Dumbbell, Stethoscope, Users, Wrench, Brain, Apple } from "lucide-react";
import sectionImg from "@/assets/section-fitness.jpg";
import specialistImg from "@/assets/fitness-specialist.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const FitnessServicesSection = () => {
  const fitnessCore = [
    "High-performance gym floor with premium equipment",
    "Group fitness classes, functional training, and strength zones",
    "Member rating, star reward system, and weekly Tank competitions",
    "Tiered membership — Junior, Senior, and Super Senior (by experience)",
  ];

  const specialists = [
    { icon: Apple, title: "Nutrition & Dietetics", desc: "Certified dietitian on-site providing personalised meal plans, body composition analysis, and supplement guidance — a key upsell revenue stream" },
    { icon: Stethoscope, title: "Physiotherapy", desc: "In-house physiotherapist for injury prevention, rehabilitation, and sports performance — creates a clinical trust factor that drives premium membership retention" },
    { icon: Brain, title: "Clinic Therapist", desc: "Licensed therapist for mental wellness support, stress counselling, and holistic mind-body alignment — increasingly critical in urban wellness demand" },
  ];

  const operations = [
    { icon: Users, text: "Facility Manager — day-to-day operations oversight" },
    { icon: Users, text: "Watchmen / Security Personnel — round-the-clock safety, CCTV monitoring" },
    { icon: Users, text: "Housekeeping & Cleaning Staff — continuous cleanliness standards" },
    { icon: Wrench, text: "Equipment Maintenance Technician — regular preventive maintenance" },
    { icon: Users, text: "Front Desk & Member Relations Staff — onboarding & feedback" },
  ];

  return (
    <section id="fitness-services" className="section-padding bg-card relative overflow-hidden texture-grain" aria-labelledby="fitness-heading">
      {/* Decorative Glow */}
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Banner Image */}
      <RevealSection direction="up">
        <div className="relative w-full h-80 md:h-[28rem] mb-24 overflow-hidden rounded-[2rem] container-max mx-auto border border-white/5">
          <img src={sectionImg} alt="Premium gym floor with equipment" className="w-full h-full object-cover grayscale opacity-70" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-card/90 via-card/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />
          <div className="absolute inset-0 flex items-center px-10 md:px-16">
            <div className="max-w-2xl">
              <span className="text-xs font-body uppercase tracking-[0.3em] text-primary font-semibold mb-3 block">Fitness & Professional Services</span>
              <h2 id="fitness-heading" className="font-display text-4xl md:text-6xl text-foreground leading-tight">
                WORLD-CLASS <span className="text-primary">FITNESS</span> OPERATION
              </h2>
            </div>
          </div>
          <div className="absolute bottom-10 right-10 w-24 h-24 border-b-2 border-r-2 border-primary/40 rounded-br-3xl" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        {/* Fitness Core */}
        <RevealSection direction="left" delay={100}>
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground">Fitness Core</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {fitnessCore.map((item, i) => (
                <RevealSection key={item} direction="up" delay={i * 80}>
                  <div className="card-glass rounded-2xl p-6 flex items-start gap-4 hover:border-primary/50 group border border-white/5">
                    <div className="w-3 h-3 rounded-full bg-primary mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                    <p className="text-foreground/80 font-body text-sm leading-relaxed">{item}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Specialist Health Services with Image */}
        <RevealSection direction="right" delay={100}>
          <div className="mb-16">
            <div className="relative w-full h-48 md:h-64 mb-8 overflow-hidden rounded-xl group">
              <img src={specialistImg} alt="Specialist health consultation" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary/60" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-display text-3xl md:text-4xl text-foreground drop-shadow-lg">Specialist Health Services</h3>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {specialists.map((spec, i) => (
                <RevealSection key={spec.title} direction="scale" delay={i * 120}>
                  <article className="card-glass rounded-[2rem] p-10 group border border-white/5">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500 shadow-xl group-hover:shadow-primary/20">
                      <spec.icon className="w-8 h-8 text-primary group-hover:text-background transition-colors duration-500" />
                    </div>
                    <h4 className="font-display text-2xl text-foreground mb-4 group-hover:text-primary transition-colors tracking-tight uppercase">{spec.title}</h4>
                    <p className="text-foreground/60 font-body text-sm leading-relaxed">{spec.desc}</p>
                  </article>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Operations Staff */}
        <RevealSection direction="up" delay={100}>
          <div>
            <h3 className="font-display text-2xl text-foreground mb-6">Operations & Maintenance Staff</h3>
            <p className="text-foreground/60 font-body mb-6">A well-run facility builds trust. The centre employs a full maintenance and support team:</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {operations.map((op, i) => (
                <RevealSection key={op.text} direction="up" delay={i * 80}>
                  <div className="card-glass rounded-lg p-4 flex items-start gap-3 hover:border-primary/30 transition-all duration-300 border border-transparent">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-foreground/70 font-body text-sm">{op.text}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default FitnessServicesSection;
